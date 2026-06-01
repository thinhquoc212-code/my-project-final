const Course = require('../model/Course');
const Payment = require('../model/Payment');

function fail(res, status, error) {
  return res.status(status).json({ success: false, error });
}

async function createPayment(req, res, next) {
  try {
    const {
      course_id,
      payment_method,
      card_number,
      voucher_code,
    } = req.body;

    if (!course_id) {
      return fail(res, 400, 'Thiếu course_id');
    }

    const course = await Course.getById(course_id);

    if (!course) {
      return fail(res, 404, 'Không tìm thấy khóa học');
    }

    const alreadyPaid = await Payment.checkPaid(req.user.id, course_id);

    if (alreadyPaid && Number(course.is_free) !== 1) {
      return fail(res, 409, 'Bạn đã mua khoá này');
    }

    const payment = await Payment.create({
      user_id: req.user.id,
      course_id,
      amount: course.price,
      payment_method: payment_method || 'Demo',
      card_number: card_number || 'demo',
      voucher_code,
    });

    return res.status(201).json({
      success: true,
      message: 'Thanh toán thành công',
      data: {
        course_id,
        order_code: payment?.order_code,
        original_price: payment?.original_price,
        discount_amount: payment?.discount_amount,
        final_price: payment?.final_price,
        paid_at: payment?.paid_at || new Date(),
      },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createPayment,
};
