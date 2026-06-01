const Review = require('../../model/Review');
const { ok } = require('./controllerUtils');

module.exports = {
  async getAll(req, res, next) {
    try { return res.json({ success: true, ...(await Review.getAll(req.query)) }); } catch (error) { return next(error); }
  },
  async updateStatus(req, res, next) {
    try { return ok(res, await Review.updateStatus(req.params.id, req.body.status), 'Cập nhật đánh giá thành công'); } catch (error) { return next(error); }
  },
  async delete(req, res, next) {
    try { return ok(res, { deleted: await Review.deleteById(req.params.id) }, 'Xoá thành công'); } catch (error) { return next(error); }
  },
};
