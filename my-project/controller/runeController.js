const Rune = require('../model/Rune');

async function getAll(req, res, next) {
  try {
    const result = await Rune.getAll({
      tree: req.query.tree,
      search: req.query.search,
      page: req.query.page || 1,
      limit: req.query.limit || 100,
      publicOnly: true,
    });
    return res.json({ success: true, ...result });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAll,
};
