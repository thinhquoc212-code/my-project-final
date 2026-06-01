const pool = require('./db');

function normalizePaging(page = 1, limit = 10) {
  const currentPage = Math.max(1, Number(page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

  return {
    page: currentPage,
    limit: pageSize,
    offset: (currentPage - 1) * pageSize,
  };
}

function jsonValue(value) {
  if (value == null || value === '') return null;
  return JSON.stringify(Array.isArray(value) ? value : String(value).split(',').map((item) => item.trim()).filter(Boolean));
}

async function pagedQuery({
  select,
  from,
  where = [],
  params = [],
  orderBy = 'id DESC',
  page = 1,
  limit = 10,
  countDistinct = 'id',
}) {
  const paging = normalizePaging(page, limit);
  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const [data] = await pool.query(
    `${select} ${from} ${whereSql} ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
    [...params, paging.limit, paging.offset],
  );
  const [countRows] = await pool.query(
    `SELECT COUNT(DISTINCT ${countDistinct}) AS total ${from} ${whereSql}`,
    params,
  );
  const total = countRows[0]?.total || 0;

  return {
    data,
    total,
    page: paging.page,
    totalPages: Math.max(1, Math.ceil(total / paging.limit)),
  };
}

async function getById(table, id, columns = '*') {
  const [rows] = await pool.query(`SELECT ${columns} FROM ${table} WHERE id = ?`, [id]);
  return rows[0] || null;
}

async function createRow(table, fields, data, afterCreate = null) {
  const keys = fields.filter((field) => data[field] !== undefined);
  const values = keys.map((key) => key === 'tags' ? jsonValue(data[key]) : data[key]);
  const placeholders = keys.map(() => '?').join(', ');
  const [result] = await pool.query(
    `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders})`,
    values,
  );
  return afterCreate ? afterCreate(result.insertId) : getById(table, result.insertId);
}

async function updateRow(table, id, fields, data, afterUpdate = null) {
  const keys = fields.filter((field) => data[field] !== undefined);
  if (keys.length === 0) {
    return afterUpdate ? afterUpdate(id) : getById(table, id);
  }
  const assignments = keys.map((key) => `${key} = ?`).join(', ');
  const values = keys.map((key) => key === 'tags' ? jsonValue(data[key]) : data[key]);
  await pool.query(`UPDATE ${table} SET ${assignments} WHERE id = ?`, [...values, id]);
  return afterUpdate ? afterUpdate(id) : getById(table, id);
}

async function deleteById(table, id) {
  const [result] = await pool.query(`DELETE FROM ${table} WHERE id = ?`, [id]);
  return result.affectedRows > 0;
}

module.exports = {
  pool,
  normalizePaging,
  jsonValue,
  pagedQuery,
  getById,
  createRow,
  updateRow,
  deleteById,
};
