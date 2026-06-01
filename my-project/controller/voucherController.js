const Voucher = require('../model/Voucher');
const Course = require('../model/Course');

function fail(res, status, error) {
  return res.status(status).json({ success: false, error });
}

function calculateDiscount(voucher, amount) {
  const price = Number(amount || 0);
  const value = Number(voucher.value || 0);
  const discount = voucher.type === 'percent' ? Math.round((price * value) / 100) : value;
  return Math.min(price, discount);
}

async function validate(req, res, next) {
  try {
    const code = String(req.body.code || '').trim().toUpperCase();
    const courseId = req.body.course_id;

    if (!code) {
      return fail(res, 400, 'Vui lòng nhập mã giảm giá');
    }

    const course = courseId ? await Course.getById(courseId) : null;
    const amount = course ? Number(course.price || 0) : Number(req.body.amount || 0);
    const voucher = await Voucher.getByCode(code);

    if (!voucher) {
      return fail(res, 404, 'Mã giảm giá không hợp lệ hoặc đã hết hạn');
    }

    if (amount < Number(voucher.min_order || 0)) {
      return fail(res, 400, `Đơn hàng cần tối thiểu ${Number(voucher.min_order).toLocaleString('vi-VN')}đ để dùng mã này`);
    }

    const discount_amount = calculateDiscount(voucher, amount);

    return res.json({
      success: true,
      data: {
        voucher,
        discount_amount,
        final_price: Math.max(0, amount - discount_amount),
      },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  validate,
};
