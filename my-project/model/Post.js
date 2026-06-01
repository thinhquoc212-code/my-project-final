const { pool, pagedQuery, getById, createRow, updateRow, deleteById } = require('./adminUtils');

async function getAll({ category_id, status, search, page = 1, limit = 10 } = {}) {
  const where = [];
  const params = [];
  if (category_id) {
    where.push('p.category_id = ?');
    params.push(category_id);
  }
  if (status) {
    where.push('p.status = ?');
    params.push(status);
  }
  if (search) {
    where.push('(p.title LIKE CONCAT("%", ?, "%") OR p.slug LIKE CONCAT("%", ?, "%"))');
    params.push(search, search);
  }
  return pagedQuery({
    select: 'SELECT p.*, pc.name AS category_name, u.username AS author_name',
    from: 'FROM posts p LEFT JOIN post_categories pc ON pc.id = p.category_id LEFT JOIN users u ON u.id = p.author_id',
    where,
    params,
    orderBy: 'p.created_at DESC',
    page,
    limit,
    countDistinct: 'p.id',
  });
}

async function getStats() {
  const [[total]] = await pool.query('SELECT COUNT(*) AS total FROM posts');
  const [statusRows] = await pool.query('SELECT status, COUNT(*) AS total FROM posts GROUP BY status');
  const [[views]] = await pool.query('SELECT COALESCE(SUM(views), 0) AS totalViews FROM posts');
  const byStatus = Object.fromEntries(statusRows.map((row) => [row.status, row.total]));
  return {
    total: total.total || 0,
    published: byStatus.published || 0,
    draft: byStatus.draft || 0,
    hidden: byStatus.hidden || 0,
    totalViews: views.totalViews || 0,
  };
}

async function getPublished({ category_id, search, page = 1, limit = 9 } = {}) {
  const where = ['p.status = ?'];
  const params = ['published'];
  if (category_id) {
    where.push('p.category_id = ?');
    params.push(category_id);
  }
  if (search) {
    where.push('(p.title LIKE CONCAT("%", ?, "%") OR p.content LIKE CONCAT("%", ?, "%"))');
    params.push(search, search);
  }
  return pagedQuery({
    select: 'SELECT p.id, p.title, p.slug, p.thumbnail_url, p.content, p.tags, p.views, p.created_at, p.is_featured, pc.name AS category_name, u.username AS author_name',
    from: 'FROM posts p LEFT JOIN post_categories pc ON pc.id = p.category_id LEFT JOIN users u ON u.id = p.author_id',
    where,
    params,
    orderBy: 'p.created_at DESC',
    page,
    limit,
    countDistinct: 'p.id',
  });
}

async function getFeaturedPublished() {
  const [rows] = await pool.query(
    `SELECT p.id, p.title, p.slug, p.thumbnail_url, p.content, p.tags, p.views, p.created_at, p.is_featured,
            pc.name AS category_name, u.username AS author_name
     FROM posts p
     LEFT JOIN post_categories pc ON pc.id = p.category_id
     LEFT JOIN users u ON u.id = p.author_id
     WHERE p.status = 'published' AND COALESCE(p.is_featured, 0) = 1
     ORDER BY p.updated_at DESC, p.created_at DESC
     LIMIT 1`,
  );
  return rows[0] || null;
}

async function getBySlug(slug) {
  const [rows] = await pool.query(
    `SELECT p.*, pc.name AS category_name, u.username AS author_name
     FROM posts p
     LEFT JOIN post_categories pc ON pc.id = p.category_id
     LEFT JOIN users u ON u.id = p.author_id
     WHERE p.slug = ? AND p.status = 'published'
     LIMIT 1`,
    [slug],
  );
  return rows[0] || null;
}

async function incrementViews(id) {
  await pool.query('UPDATE posts SET views = views + 1 WHERE id = ?', [id]);
}

async function setFeatured(id, isFeatured) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    if (Number(isFeatured) === 1) {
      await connection.query('UPDATE posts SET is_featured = 0 WHERE id <> ?', [id]);
    }
    await connection.query('UPDATE posts SET is_featured = ? WHERE id = ?', [Number(isFeatured) === 1 ? 1 : 0, id]);
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
  return getById('posts', id);
}

module.exports = {
  getAll,
  getPublished,
  getFeaturedPublished,
  getBySlug,
  getById: (id) => getById('posts', id),
  create: (data) => createRow('posts', ['title', 'slug', 'thumbnail_url', 'content', 'category_id', 'author_id', 'tags', 'status'], data),
  update: (id, data) => updateRow('posts', id, ['title', 'slug', 'thumbnail_url', 'content', 'category_id', 'author_id', 'tags', 'status'], data),
  updateStatus: (id, status) => updateRow('posts', id, ['status'], { status }),
  setFeatured,
  deleteById: (id) => deleteById('posts', id),
  incrementViews,
  getStats,
};
