const Post = require('../model/Post');

function fail(res, status, error) {
  return res.status(status).json({ success: false, error });
}

async function getAll(req, res, next) {
  try {
    const result = await Post.getPublished({
      category_id: req.query.category_id,
      search: req.query.search,
      page: req.query.page || 1,
      limit: req.query.limit || 9,
    });
    return res.json({ success: true, ...result });
  } catch (error) {
    return next(error);
  }
}

async function getFeatured(req, res, next) {
  try {
    const post = await Post.getFeaturedPublished();
    return res.json({ success: true, data: post });
  } catch (error) {
    return next(error);
  }
}

async function getBySlug(req, res, next) {
  try {
    const post = await Post.getBySlug(req.params.slug);
    if (!post) {
      return fail(res, 404, 'Không tìm thấy bài viết');
    }
    await Post.incrementViews(post.id);
    return res.json({ success: true, data: { ...post, views: Number(post.views || 0) + 1 } });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAll,
  getFeatured,
  getBySlug,
};
