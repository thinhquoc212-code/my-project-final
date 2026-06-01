const PostCategory = require('../model/PostCategory');

async function getAll(req, res, next) {
  try {
    const categories = await PostCategory.getAll();
    return res.json({ success: true, data: categories });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAll,
};
