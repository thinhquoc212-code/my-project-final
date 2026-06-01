const PostCategory = require('../../model/PostCategory');
const { crudController } = require('./controllerUtils');

module.exports = crudController(PostCategory, { required: ['name', 'slug'] });
