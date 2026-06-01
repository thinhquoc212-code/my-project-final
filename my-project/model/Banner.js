const { pool, createRow, updateRow, deleteById } = require('./adminUtils');

async function getAll({ is_active } = {}) {
  const params = [];
  let where = '';
  if (is_active !== undefined && is_active !== '') {
    where = 'WHERE is_active = ?';
    params.push(Number(is_active));
  }
  const [rows] = await pool.query(`SELECT * FROM banners ${where} ORDER BY sort_order ASC, created_at DESC`, params);
  return rows;
}

module.exports = {
  getAll,
  create: (data) => createRow('banners', ['title', 'image_url', 'link_url', 'position', 'sort_order', 'is_active'], data),
  update: (id, data) => updateRow('banners', id, ['title', 'image_url', 'link_url', 'position', 'sort_order', 'is_active'], data),
  deleteById: (id) => deleteById('banners', id),
};
