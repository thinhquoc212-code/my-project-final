const Rune = require('../../model/Rune');
const { crudController } = require('./controllerUtils');

module.exports = crudController(Rune, { required: ['name', 'tree'] });
