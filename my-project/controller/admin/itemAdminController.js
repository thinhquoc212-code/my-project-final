const Item = require('../../model/Item');
const { crudController } = require('./controllerUtils');

module.exports = crudController(Item, { required: ['name'] });
