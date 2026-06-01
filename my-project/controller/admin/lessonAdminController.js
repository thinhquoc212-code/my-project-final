const Lesson = require('../../model/Lesson');
const { crudController } = require('./controllerUtils');

const base = crudController(Lesson, { required: ['title'] });

module.exports = {
  ...base,
  async getByCourse(req, res, next) {
    req.query.course_id = req.params.id;
    return base.getAll(req, res, next);
  },
  async createForCourse(req, res, next) {
    req.body.course_id = req.params.id;
    return base.create(req, res, next);
  },
};
