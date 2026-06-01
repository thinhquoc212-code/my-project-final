const { pool, getById, createRow, updateRow, deleteById } = require('./adminUtils');

async function getAll() {
  const [rows] = await pool.query('SELECT * FROM post_categories ORDER BY name ASC');
  return rows;
}

module.exports = {
  getAll,
  getById: (id) => getById('post_categories', id),
  create: (data) => createRow('post_categories', ['name', 'slug'], data),
  update: (id, data) => updateRow('post_categories', id, ['name', 'slug'], data),
  deleteById: (id) => deleteById('post_categories', id),
};
