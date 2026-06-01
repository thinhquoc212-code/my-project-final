const { pool, getById, createRow, updateRow, deleteById } = require('./adminUtils');

async function getAll() {
  const [rows] = await pool.query('SELECT * FROM course_categories ORDER BY name ASC');
  return rows;
}

module.exports = {
  getAll,
  getById: (id) => getById('course_categories', id),
  create: (data) => createRow('course_categories', ['name', 'slug'], data),
  update: (id, data) => updateRow('course_categories', id, ['name', 'slug'], data),
  deleteById: (id) => deleteById('course_categories', id),
};
