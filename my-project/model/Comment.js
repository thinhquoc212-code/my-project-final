const { pagedQuery, updateRow, deleteById } = require('./adminUtils');

async function getAll({ course_id, lesson_id, status, page = 1, limit = 10 } = {}) {
  const where = [];
  const params = [];
  if (course_id) {
    where.push('cc.course_id = ?');
    params.push(course_id);
  }
  if (lesson_id) {
    where.push('cc.lesson_id = ?');
    params.push(lesson_id);
  }
  if (status) {
    where.push('cc.status = ?');
    params.push(status);
  }
  return pagedQuery({
    select: 'SELECT cc.*, u.username, c.title AS course_title, cl.title AS lesson_title',
    from: 'FROM course_comments cc LEFT JOIN users u ON u.id = cc.user_id LEFT JOIN courses c ON c.id = cc.course_id LEFT JOIN course_lessons cl ON cl.id = cc.lesson_id',
    where,
    params,
    orderBy: 'cc.created_at DESC',
    page,
    limit,
    countDistinct: 'cc.id',
  });
}

module.exports = {
  getAll,
  updateStatus: (id, status) => updateRow('course_comments', id, ['status'], { status }),
  deleteById: (id) => deleteById('course_comments', id),
};
