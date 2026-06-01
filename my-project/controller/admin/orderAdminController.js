const Order = require('../../model/Order');
const { ok } = require('./controllerUtils');

module.exports = {
  async getAll(req, res, next) {
    try {
      return res.json({ success: true, ...(await Order.getAll(req.query)) });
    } catch (error) {
      return next(error);
    }
  },
  async getById(req, res, next) {
    try {
      const order = await Order.getById(req.params.id);
      if (!order) return res.status(404).json({ success: false, error: 'Không tìm thấy' });
      return ok(res, order);
    } catch (error) {
      return next(error);
    }
  },
  async updateStatus(req, res, next) {
    try {
      return ok(res, await Order.updateStatus(req.params.id, req.body.status), 'Cập nhật trạng thái thành công');
    } catch (error) {
      return next(error);
    }
  },
};
