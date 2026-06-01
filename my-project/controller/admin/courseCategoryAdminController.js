const CourseCategory = require('../../model/CourseCategory');
const { crudController } = require('./controllerUtils');

module.exports = crudController(CourseCategory, { required: ['name', 'slug'] });
