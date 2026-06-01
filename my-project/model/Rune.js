const { pagedQuery, getById, createRow, updateRow, deleteById } = require('./adminUtils');

async function getAll({ tree, search, page = 1, limit = 10, publicOnly = false } = {}) {
  const where = [];
  const params = [];
  if (publicOnly) {
    where.push('is_visible = 1');
  }
  if (tree) {
    where.push('tree = ?');
    params.push(tree);
  }
  if (search) {
    where.push('name LIKE CONCAT("%", ?, "%")');
    params.push(search);
  }
  return pagedQuery({
    select: 'SELECT *',
    from: 'FROM runes',
    where,
    params,
    orderBy: 'tree ASC, name ASC',
    page,
    limit,
  });
}

module.exports = {
  getAll,
  getById: (id) => getById('runes', id),
  create: (data) => createRow('runes', ['name', 'role', 'tree', 'description', 'image_url', 'is_visible'], data),
  update: (id, data) => updateRow('runes', id, ['name', 'role', 'tree', 'description', 'image_url', 'is_visible'], data),
  deleteById: (id) => deleteById('runes', id),
};
