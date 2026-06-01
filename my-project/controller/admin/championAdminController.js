const Champion = require('../../model/Champion');
const { invalidateTierListCache } = require('../championController');
const { getById } = require('../../model/adminUtils');
const { crudController, ok, notFound } = require('./controllerUtils');

module.exports = {
  ...crudController(Champion, { required: ['name', 'title', 'lane', 'tier'] }),
  async getById(req, res, next) {
    try {
      const champion = await getById('champions', req.params.id);
      if (!champion) return notFound(res);
      return ok(res, champion);
    } catch (error) {
      return next(error);
    }
  },
  async updateVisibility(req, res, next) {
    try {
      const champion = await Champion.updateVisibility(req.params.id, req.body.is_visible);
      invalidateTierListCache(champion?.lane);
      return ok(res, champion, 'Cập nhật hiển thị thành công');
    } catch (error) {
      return next(error);
    }
  },
};
