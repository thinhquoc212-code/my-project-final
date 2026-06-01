const User = require('../../model/User');
const { crudController, ok } = require('./controllerUtils');

module.exports = {
  ...crudController(User, { required: ['username', 'email'] }),
  async updateRole(req, res, next) {
    try {
      return ok(res, await User.updateRole(req.params.id, req.body.role), 'Cập nhật quyền thành công');
    } catch (error) {
      return next(error);
    }
  },
  async updateStatus(req, res, next) {
    try {
      return ok(res, await User.updateStatus(req.params.id, req.body.status), 'Cập nhật trạng thái thành công');
    } catch (error) {
      return next(error);
    }
  },
};
