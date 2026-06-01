const { pagedQuery, getById, createRow, updateRow, deleteById, pool } = require('./adminUtils');

async function getAll({ is_active, page = 1, limit = 10 } = {}) {
  const where = [];
  const params = [];
  if (is_active !== undefined && is_active !== '') {
    where.push('is_active = ?');
    params.push(Number(is_active));
  }
  return pagedQuery({ select: 'SELECT *', from: 'FROM vouchers', where, params, orderBy: 'created_at DESC', page, limit });
}

async function getByCode(code) {
  const [rows] = await pool.query(
    `SELECT * FROM vouchers
     WHERE code = ? AND is_active = 1
       AND (start_date IS NULL OR start_date <= CURDATE())
       AND (end_date IS NULL OR end_date >= CURDATE())
       AND used_count < max_uses`,
    [code],
  );
  return rows[0] || null;
}

async function incrementUsed(id) {
  await pool.query('UPDATE vouchers SET used_count = used_count + 1 WHERE id = ?', [id]);
  return getById('vouchers', id);
}

module.exports = {
  getAll,
  getById: (id) => getById('vouchers', id),
  getByCode,
  create: (data) => createRow('vouchers', ['code', 'type', 'value', 'min_order', 'max_uses', 'start_date', 'end_date', 'is_active'], data),
  update: (id, data) => updateRow('vouchers', id, ['code', 'type', 'value', 'min_order', 'max_uses', 'start_date', 'end_date', 'is_active'], data),
  deleteById: (id) => deleteById('vouchers', id),
  incrementUsed,
};
