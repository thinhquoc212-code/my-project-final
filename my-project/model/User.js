const pool = require('./db');
const { pagedQuery, updateRow, deleteById: deleteRow } = require('./adminUtils');

function logQueryError(functionName, error) {
  console.error(`[User.${functionName}]`, error);
}

async function findByEmail(email) {
  try {
    const [rows] = await pool.query(
      'SELECT id, username, email, role, status, avatar_url, created_at FROM users WHERE email = ?',
      [email],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('findByEmail', error);
    throw new Error(`Cannot find user by email: ${error.message}`);
  }
}

async function findByEmailWithPassword(email) {
  try {
    const [rows] = await pool.query(
      'SELECT id, username, email, password_hash, role, status, avatar_url, created_at FROM users WHERE email = ?',
      [email],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('findByEmailWithPassword', error);
    throw new Error(`Cannot find user credentials by email: ${error.message}`);
  }
}

async function findById(id) {
  try {
    const [rows] = await pool.query(
      'SELECT id, username, email, role, status, avatar_url, last_login, created_at FROM users WHERE id = ?',
      [id],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('findById', error);
    throw new Error(`Cannot find user by id: ${error.message}`);
  }
}

async function create({ username, email, password_hash }) {
  try {
    const hash = password_hash || '$2a$10$Tqf2uXMfVSEHzj3R2y.aU.eujHeUNrHcH7OwbX4j48Yq0tM/uH.Hq';
    const [result] = await pool.query(
      'INSERT INTO users (username, email, password_hash, role, status, avatar_url) VALUES (?, ?, ?, ?, ?, ?)',
      [username, email, hash, arguments[0].role || 'student', arguments[0].status || 'active', arguments[0].avatar_url || null],
    );

    return findById(result.insertId);
  } catch (error) {
    logQueryError('create', error);
    throw new Error(`Cannot create user: ${error.message}`);
  }
}

async function getAll({
  role,
  status,
  search,
  page = 1,
  limit = 10,
} = {}) {
  const where = [];
  const params = [];

  if (role) {
    where.push('role = ?');
    params.push(role);
  }
  if (status) {
    where.push('status = ?');
    params.push(status);
  }
  if (search) {
    where.push('(username LIKE CONCAT("%", ?, "%") OR email LIKE CONCAT("%", ?, "%"))');
    params.push(search, search);
  }

  return pagedQuery({
    select: 'SELECT id, username, email, role, status, avatar_url, last_login, created_at',
    from: 'FROM users',
    where,
    params,
    orderBy: 'created_at DESC',
    page,
    limit,
  });
}

async function updateRole(id, role) {
  return updateRow('users', id, ['role'], { role }, findById);
}

async function updateStatus(id, status) {
  return updateRow('users', id, ['status'], { status }, findById);
}

async function update(id, fields) {
  return updateRow('users', id, ['username', 'email', 'avatar_url'], fields, findById);
}

async function deleteById(id) {
  return deleteRow('users', id);
}

async function getStats() {
  const [[totalRow]] = await pool.query('SELECT COUNT(*) AS total FROM users');
  const [roleRows] = await pool.query('SELECT role, COUNT(*) AS total FROM users GROUP BY role');
  const [[monthRow]] = await pool.query('SELECT COUNT(*) AS total FROM users WHERE created_at >= DATE_FORMAT(NOW(), "%Y-%m-01")');
  const [[weekRow]] = await pool.query('SELECT COUNT(*) AS total FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)');
  const byRole = Object.fromEntries(roleRows.map((row) => [row.role, row.total]));

  return {
    total: totalRow.total || 0,
    admins: byRole.admin || 0,
    instructors: byRole.instructor || 0,
    students: byRole.student || 0,
    newThisMonth: monthRow.total || 0,
    newThisWeek: weekRow.total || 0,
  };
}

module.exports = {
  findByEmail,
  findByEmailWithPassword,
  findById,
  create,
  getAll,
  updateRole,
  updateStatus,
  update,
  deleteById,
  getStats,
};
