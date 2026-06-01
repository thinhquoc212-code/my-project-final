const Comment = require('../../model/Comment');
const { ok } = require('./controllerUtils');

module.exports = {
  async getAll(req, res, next) {
    try { return res.json({ success: true, ...(await Comment.getAll(req.query)) }); } catch (error) { return next(error); }
  },
  async updateStatus(req, res, next) {
    try { return ok(res, await Comment.updateStatus(req.params.id, req.body.status), 'Cập nhật bình luận thành công'); } catch (error) { return next(error); }
  },
  async delete(req, res, next) {
    try { return ok(res, { deleted: await Comment.deleteById(req.params.id) }, 'Xoá thành công'); } catch (error) { return next(error); }
  },
};
