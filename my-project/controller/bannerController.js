const Banner = require('../model/Banner');

async function getAll(req, res, next) {
  try {
    const banners = await Banner.getAll({ is_active: 1 });
    return res.json({ success: true, data: banners });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAll,
};
