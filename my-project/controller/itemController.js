const Item = require('../model/Item');

async function getAll(req, res, next) {
  try {
    const result = await Item.getAll({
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
