const { pagedQuery, getById, createRow, updateRow, deleteById } = require('./adminUtils');

async function getAll({ course_id, search, page = 1, limit = 10 } = {}) {
  const where = [];
  const params = [];
  if (course_id) {
    where.push('course_id = ?');
    params.push(course_id);
  }
  if (search) {
    where.push('title LIKE CONCAT("%", ?, "%")');
    params.push(search);
  }
  return pagedQuery({
    select: 'SELECT *',
    from: 'FROM course_lessons',
    where,
    params,
    orderBy: 'sort_order ASC, episode_number ASC',
    page,
    limit,
  });
}

module.exports = {
  getAll,
  getById: (id) => getById('course_lessons', id),
  create: (data) => createRow('course_lessons', ['course_id', 'episode_number', 'title', 'description', 'video_url', 'duration', 'views', 'rating', 'is_preview', 'sort_order', 'status'], data),
  update: (id, data) => updateRow('course_lessons', id, ['episode_number', 'title', 'description', 'video_url', 'duration', 'views', 'rating', 'is_preview', 'sort_order', 'status'], data),
  deleteById: (id) => deleteById('course_lessons', id),
};
