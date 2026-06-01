const { pagedQuery, getById, createRow, updateRow, deleteById } = require('./adminUtils');

async function getAll({ search, page = 1, limit = 10, publicOnly = false } = {}) {
  const where = [];
  const params = [];
  if (publicOnly) {
    where.push('is_visible = 1');
  }
  if (search) {
    where.push('name LIKE CONCAT("%", ?, "%")');
    params.push(search);
  }
  return pagedQuery({
    select: 'SELECT *',
    from: 'FROM items',
    where,
    params,
    orderBy: 'created_at DESC',
    page,
    limit,
  });
}

module.exports = {
  getAll,
  getById: (id) => getById('items', id),
  create: (data) => createRow('items', ['name', 'price', 'image_url', 'description', 'is_visible'], data),
  update: (id, data) => updateRow('items', id, ['name', 'price', 'image_url', 'description', 'is_visible'], data),
  deleteById: (id) => deleteById('items', id),
};
