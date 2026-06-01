const Voucher = require('../../model/Voucher');
const { crudController } = require('./controllerUtils');

module.exports = crudController(Voucher, { required: ['code', 'type', 'value'] });
