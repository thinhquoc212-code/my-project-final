const pool = require('./db');
const Course = require('./Course');
const Voucher = require('./Voucher');
const { pagedQuery, updateRow } = require('./adminUtils');

function logQueryError(functionName, error) {
  console.error(`[Payment.${functionName}]`, error);
}

async function create({
  user_id,
  course_id,
  amount,
  payment_method,
  card_number,
  voucher_code,
}) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    let voucher = null;
    let discountAmount = 0;
    const originalPrice = Number(amount || 0);

    if (voucher_code) {
      voucher = await Voucher.getByCode(String(voucher_code).trim().toUpperCase());
      if (!voucher) {
        throw new Error('Mã giảm giá không hợp lệ hoặc đã hết hạn');
      }
      if (originalPrice < Number(voucher.min_order || 0)) {
        throw new Error(`Đơn hàng cần tối thiểu ${Number(voucher.min_order).toLocaleString('vi-VN')}đ để dùng mã này`);
      }
      discountAmount = voucher.type === 'percent'
        ? Math.round((originalPrice * Number(voucher.value)) / 100)
        : Number(voucher.value);
      discountAmount = Math.min(discountAmount, originalPrice);
    }

    const finalPrice = Math.max(0, originalPrice - discountAmount);
    const orderCode = `ORD${Date.now()}${Math.floor(Math.random() * 900 + 100)}`;
    const methodMap = {
      vnpay: 'vnpay',
      momo: 'momo',
      bank_transfer: 'bank_transfer',
      demo: 'demo',
      Demo: 'demo',
      card: 'demo',
    };
    const method = methodMap[payment_method] || 'demo';

    const [orderResult] = await connection.query(
      `INSERT INTO orders
        (order_code, user_id, course_id, original_price, discount_amount, final_price, voucher_id, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'paid')`,
      [orderCode, user_id, course_id, originalPrice, discountAmount, finalPrice, voucher?.id || null],
    );

    const transactionCode = `TXN${Date.now()}${Math.floor(Math.random() * 900 + 100)}`;
    const [transactionResult] = await connection.query(
      `INSERT INTO payment_transactions
        (order_id, transaction_code, method, amount, status, note, paid_at)
       VALUES (?, ?, ?, ?, 'success', ?, NOW())`,
      [orderResult.insertId, transactionCode, method, finalPrice, card_number ? `Card ending ${String(card_number).slice(-4)}` : 'Demo payment'],
    );

    await connection.query(
      `INSERT IGNORE INTO enrollments (user_id, course_id)
       VALUES (?, ?)`,
      [user_id, course_id],
    );

    if (voucher) {
      await connection.query('UPDATE vouchers SET used_count = used_count + 1 WHERE id = ?', [voucher.id]);
    }

    const [rows] = await connection.query(
      `SELECT pt.*, o.order_code, o.original_price, o.discount_amount, o.final_price
       FROM payment_transactions pt
       JOIN orders o ON o.id = pt.order_id
       WHERE pt.id = ?`,
      [transactionResult.insertId],
    );

    await connection.commit();
    return rows[0] || null;
  } catch (error) {
    await connection.rollback();
    logQueryError('create', error);
    throw new Error(`Cannot create payment: ${error.message}`);
  } finally {
    connection.release();
  }
}

async function checkPaid(userId, courseId) {
  try {
    const course = await Course.getById(courseId);

    if (course && Number(course.is_free) === 1) {
      return true;
    }

    const [rows] = await pool.query(
      `SELECT id
       FROM orders
       WHERE user_id = ? AND course_id = ? AND status = 'paid'
       LIMIT 1`,
      [userId, courseId],
    );

    return rows.length > 0;
  } catch (error) {
    logQueryError('checkPaid', error);
    throw new Error(`Cannot check payment: ${error.message}`);
  }
}

module.exports = {
  create,
  checkPaid,
  getAll: async ({ method, status, page = 1, limit = 10 } = {}) => {
    const where = [];
    const params = [];
    if (method) {
      where.push('pt.method = ?');
      params.push(method);
    }
    if (status) {
      where.push('pt.status = ?');
      params.push(status);
    }
    return pagedQuery({
      select: 'SELECT pt.*, o.order_code, u.username, u.email',
      from: 'FROM payment_transactions pt LEFT JOIN orders o ON o.id = pt.order_id LEFT JOIN users u ON u.id = o.user_id',
      where,
      params,
      orderBy: 'pt.created_at DESC',
      page,
      limit,
      countDistinct: 'pt.id',
    });
  },
  getById: async (id) => {
    const [rows] = await pool.query(
      `SELECT pt.*, o.order_code, u.username, u.email
       FROM payment_transactions pt
       LEFT JOIN orders o ON o.id = pt.order_id
       LEFT JOIN users u ON u.id = o.user_id
       WHERE pt.id = ?`,
      [id],
    );
    return rows[0] || null;
  },
  update: (id, fields) => updateRow('payment_transactions', id, ['status', 'note'], fields),
};
