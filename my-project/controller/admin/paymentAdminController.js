const Payment = require('../../model/Payment');
const { ok } = require('./controllerUtils');

module.exports = {
  async getAll(req, res, next) {
    try {
      return res.json({ success: true, ...(await Payment.getAll(req.query)) });
    } catch (error) {
      return next(error);
    }
  },
  async update(req, res, next) {
    try {
      return ok(res, await Payment.update(req.params.id, req.body), 'Cập nhật thanh toán thành công');
    } catch (error) {
      return next(error);
    }
  },
};
