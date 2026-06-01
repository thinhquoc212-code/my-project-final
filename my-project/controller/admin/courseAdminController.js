const Course = require('../../model/Course');
const { getById } = require('../../model/adminUtils');
const { crudController, ok, notFound } = require('./controllerUtils');

module.exports = {
  ...crudController(Course, { required: ['title', 'difficulty'] }),
  async getById(req, res, next) {
    try {
      const course = await getById('courses', req.params.id);
      if (!course) return notFound(res);
      return ok(res, course);
    } catch (error) {
      return next(error);
    }
  },
  async updateStatus(req, res, next) {
    try {
      return ok(res, await Course.updateStatus(req.params.id, req.body.status), 'Cập nhật trạng thái thành công');
    } catch (error) {
      return next(error);
    }
  },
};
