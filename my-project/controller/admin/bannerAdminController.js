const Banner = require('../../model/Banner');
const { crudController } = require('./controllerUtils');

module.exports = crudController(Banner, { required: ['title'] });
