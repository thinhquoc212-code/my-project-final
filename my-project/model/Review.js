const { pool, pagedQuery, updateRow, deleteById } = require('./adminUtils');

async function getAll({ course_id, status, page = 1, limit = 10 } = {}) {
  const where = [];
  const params = [];
  if (course_id) {
    where.push('cr.course_id = ?');
    params.push(course_id);
  }
  if (status) {
    where.push('cr.status = ?');
    params.push(status);
  }
  return pagedQuery({
    select: 'SELECT cr.*, u.username, c.title AS course_title',
    from: 'FROM course_reviews cr LEFT JOIN users u ON u.id = cr.user_id LEFT JOIN courses c ON c.id = cr.course_id',
    where,
    params,
    orderBy: 'cr.created_at DESC',
    page,
    limit,
    countDistinct: 'cr.id',
  });
}

async function getStats() {
  const [[total]] = await pool.query('SELECT COUNT(*) AS total, COALESCE(AVG(rating), 0) AS avgRating FROM course_reviews');
  const [statusRows] = await pool.query('SELECT status, COUNT(*) AS total FROM course_reviews GROUP BY status');
  const byStatus = Object.fromEntries(statusRows.map((row) => [row.status, row.total]));
  return {
    total: total.total || 0,
    pending: byStatus.pending || 0,
    approved: byStatus.approved || 0,
    avgRating: Number(total.avgRating || 0),
  };
}

module.exports = {
  getAll,
  updateStatus: (id, status) => updateRow('course_reviews', id, ['status'], { status }),
  deleteById: (id) => deleteById('course_reviews', id),
  getStats,
};
