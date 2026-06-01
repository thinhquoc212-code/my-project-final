const { pool, pagedQuery, updateRow } = require('./adminUtils');

async function getAll({
  status,
  search,
  page = 1,
  limit = 10,
  date_from,
  date_to,
} = {}) {
  const where = [];
  const params = [];
  if (status) {
    where.push('o.status = ?');
    params.push(status);
  }
  if (date_from) {
    where.push('DATE(o.created_at) >= ?');
    params.push(date_from);
  }
  if (date_to) {
    where.push('DATE(o.created_at) <= ?');
    params.push(date_to);
  }
  if (search) {
    where.push('(o.order_code LIKE CONCAT("%", ?, "%") OR u.username LIKE CONCAT("%", ?, "%") OR c.title LIKE CONCAT("%", ?, "%"))');
    params.push(search, search, search);
  }
  return pagedQuery({
    select: 'SELECT o.*, u.username, u.email, c.title AS course_title, v.code AS voucher_code',
    from: 'FROM orders o LEFT JOIN users u ON u.id = o.user_id LEFT JOIN courses c ON c.id = o.course_id LEFT JOIN vouchers v ON v.id = o.voucher_id',
    where,
    params,
    orderBy: 'o.created_at DESC',
    page,
    limit,
    countDistinct: 'o.id',
  });
}

async function getById(id) {
  const [rows] = await pool.query(
    `SELECT o.*, u.username, u.email, c.title AS course_title, c.thumbnail_url, v.code AS voucher_code
     FROM orders o
     LEFT JOIN users u ON u.id = o.user_id
     LEFT JOIN courses c ON c.id = o.course_id
     LEFT JOIN vouchers v ON v.id = o.voucher_id
     WHERE o.id = ?`,
    [id],
  );
  const order = rows[0] || null;
  if (!order) return null;
  const [payments] = await pool.query('SELECT * FROM payment_transactions WHERE order_id = ? ORDER BY created_at DESC', [id]);
  return { ...order, payments };
}

async function updateStatus(id, status) {
  return updateRow('orders', id, ['status'], { status }, getById);
}

async function getRevenueByMonth(year) {
  const [rows] = await pool.query(
    `SELECT MONTH(created_at) AS month, COALESCE(SUM(final_price), 0) AS revenue, COUNT(*) AS order_count
     FROM orders
     WHERE status = 'paid' AND YEAR(created_at) = ?
     GROUP BY MONTH(created_at)`,
    [year],
  );
  const byMonth = Object.fromEntries(rows.map((row) => [row.month, row]));
  return Array.from({ length: 12 }, (_, index) => ({
    month: index + 1,
    revenue: Number(byMonth[index + 1]?.revenue || 0),
    order_count: byMonth[index + 1]?.order_count || 0,
  }));
}

async function getRevenueByDay(month, year) {
  const [rows] = await pool.query(
    `SELECT DAY(created_at) AS day, COALESCE(SUM(final_price), 0) AS revenue
     FROM orders
     WHERE status = 'paid' AND MONTH(created_at) = ? AND YEAR(created_at) = ?
     GROUP BY DAY(created_at)
     ORDER BY day`,
    [month, year],
  );
  return rows;
}

async function getStats() {
  const [[total]] = await pool.query('SELECT COUNT(*) AS total FROM orders');
  const [statusRows] = await pool.query('SELECT status, COUNT(*) AS total FROM orders GROUP BY status');
  const [[revenue]] = await pool.query(`SELECT COALESCE(SUM(final_price), 0) AS totalRevenue FROM orders WHERE status = 'paid'`);
  const [[month]] = await pool.query(`SELECT COALESCE(SUM(final_price), 0) AS revenueThisMonth FROM orders WHERE status = 'paid' AND created_at >= DATE_FORMAT(NOW(), '%Y-%m-01')`);
  const [[today]] = await pool.query(`SELECT COALESCE(SUM(final_price), 0) AS revenueToday FROM orders WHERE status = 'paid' AND DATE(created_at) = CURDATE()`);
  const byStatus = Object.fromEntries(statusRows.map((row) => [row.status, row.total]));
  return {
    total: total.total || 0,
    paid: byStatus.paid || 0,
    pending: byStatus.pending || 0,
    cancelled: byStatus.cancelled || 0,
    totalRevenue: revenue.totalRevenue || 0,
    revenueThisMonth: month.revenueThisMonth || 0,
    revenueToday: today.revenueToday || 0,
  };
}

module.exports = {
  getAll,
  getById,
  updateStatus,
  getRevenueByMonth,
  getRevenueByDay,
  getStats,
};
