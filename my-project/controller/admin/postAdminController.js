const Post = require('../../model/Post');
const { crudController, ok } = require('./controllerUtils');

module.exports = {
  ...crudController(Post, { required: ['title', 'slug'] }),
  async updateStatus(req, res, next) {
    try {
      return ok(res, await Post.updateStatus(req.params.id, req.body.status), 'Cập nhật trạng thái thành công');
    } catch (error) {
      return next(error);
    }
  },
  async setFeatured(req, res, next) {
    try {
      return ok(res, await Post.setFeatured(req.params.id, req.body.is_featured), 'Cập nhật bài viết nổi bật thành công');
    } catch (error) {
      return next(error);
    }
  },
};
