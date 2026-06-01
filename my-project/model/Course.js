const pool = require('./db');
const { pagedQuery, updateRow, deleteById: deleteRow } = require('./adminUtils');

function logQueryError(functionName, error) {
  console.error(`[Course.${functionName}]`, error);
}

async function getAll(page = 1, limit = 12) {
  if (page && typeof page === 'object') {
    const {
      status,
      category_id,
      search,
      instructor_id,
      page: currentPage = 1,
      limit: pageSize = 10,
    } = page;
    const where = [];
    const params = [];
    if (status) {
      where.push('c.status = ?');
      params.push(status);
    }
    if (category_id) {
      where.push('c.category_id = ?');
      params.push(category_id);
    }
    if (instructor_id) {
      where.push('c.instructor_id = ?');
      params.push(instructor_id);
    }
    if (search) {
      where.push('(c.title LIKE CONCAT("%", ?, "%") OR c.description LIKE CONCAT("%", ?, "%"))');
      params.push(search, search);
    }
    return pagedQuery({
      select: `SELECT c.*,
                      u.username AS instructor_name,
                      cc.name AS category_name,
                      (SELECT COUNT(*) FROM orders o WHERE o.course_id = c.id AND o.status = 'paid') AS sales`,
      from: `FROM courses c
             LEFT JOIN users u ON u.id = c.instructor_id
             LEFT JOIN course_categories cc ON cc.id = c.category_id`,
      where,
      params,
      orderBy: 'c.created_at DESC',
      page: currentPage,
      limit: pageSize,
      countDistinct: 'c.id',
    });
  }

  try {
    const currentPage = Number(page) || 1;
    const pageSize = Number(limit) || 12;
    const offset = (currentPage - 1) * pageSize;

    const [data] = await pool.query(
      `SELECT *
       FROM courses
       WHERE COALESCE(status, 'published') = 'published'
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [pageSize, offset],
    );
    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total
       FROM courses
       WHERE COALESCE(status, 'published') = 'published'`,
    );

    return {
      data,
      total: countRows[0].total,
      page: currentPage,
    };
  } catch (error) {
    logQueryError('getAll', error);
    throw new Error(`Cannot get courses: ${error.message}`);
  }
}

async function getById(id) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM courses
       WHERE id = ? AND COALESCE(status, 'published') = 'published'`,
      [id],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('getById', error);
    throw new Error(`Cannot get course by id: ${error.message}`);
  }
}

async function getAnyById(id) {
  const [rows] = await pool.query('SELECT * FROM courses WHERE id = ?', [id]);
  return rows[0] || null;
}

async function getFiltered({
  lane,
  difficulty,
  is_free,
  sort = 'popular',
  page = 1,
  limit = 12,
}) {
  try {
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(24, Math.max(1, Number(limit) || 12));
    const offset = (currentPage - 1) * pageSize;
    const where = ['1=1'];
    const params = [];

    where.push("COALESCE(status, 'published') = 'published'");

    if (lane) {
      where.push('lane = ?');
      params.push(lane);
    }

    if (difficulty) {
      where.push('difficulty = ?');
      params.push(difficulty);
    }

    if (is_free !== undefined && is_free !== '') {
      where.push('is_free = ?');
      params.push(Number(is_free));
    }

    const orderByMap = {
      newest: 'created_at DESC',
      popular: 'is_popular DESC, rating_count DESC, created_at DESC',
      rating: 'rating DESC, rating_count DESC',
      free: 'is_free DESC, created_at DESC',
    };
    const orderBy = orderByMap[sort] || orderByMap.popular;
    const whereSql = where.join(' AND ');

    const [data] = await pool.query(
      `SELECT id, title, description, thumbnail_url, instructor,
              champion_focus, lane, difficulty, price, video_count,
              duration_hours, rating, rating_count, is_free, is_new,
              is_popular, updated_patch, tags
       FROM courses
       WHERE ${whereSql}
       ORDER BY ${orderBy}
       LIMIT ? OFFSET ?`,
      [...params, pageSize, offset],
    );
    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total
       FROM courses
       WHERE ${whereSql}`,
      params,
    );
    const total = countRows[0].total;

    return {
      data,
      total,
      page: currentPage,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    };
  } catch (error) {
    logQueryError('getFiltered', error);
    throw new Error(`Cannot get filtered courses: ${error.message}`);
  }
}

async function create({
  title,
  description,
  price,
  thumbnail_url,
  instructor,
  instructor_id,
  category_id,
  champion_focus,
  difficulty,
  status,
}) {
  try {
    const [result] = await pool.query(
      `INSERT INTO courses
        (title, description, price, thumbnail_url, instructor, instructor_id, category_id, champion_focus, difficulty, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, price, thumbnail_url, instructor || 'Admin', instructor_id || null, category_id || null, champion_focus || null, difficulty, status || 'draft'],
    );

    return getAnyById(result.insertId);
  } catch (error) {
    logQueryError('create', error);
    throw new Error(`Cannot create course: ${error.message}`);
  }
}

async function update(id, fields) {
  return updateRow('courses', id, [
    'title',
    'description',
    'price',
    'thumbnail_url',
    'instructor',
    'instructor_id',
    'category_id',
    'champion_focus',
    'difficulty',
    'status',
  ], fields, getAnyById);
}

async function updateStatus(id, status) {
  return updateRow('courses', id, ['status'], { status }, getAnyById);
}

async function deleteById(id) {
  return deleteRow('courses', id);
}

async function getStats() {
  const [[total]] = await pool.query('SELECT COUNT(*) AS total FROM courses');
  const [statusRows] = await pool.query('SELECT status, COUNT(*) AS total FROM courses GROUP BY status');
  const [[revenue]] = await pool.query(`SELECT COALESCE(SUM(final_price), 0) AS totalRevenue FROM orders WHERE status = 'paid'`);
  const [bestSellers] = await pool.query(
    `SELECT c.id, c.title, COUNT(o.id) AS sales, COALESCE(SUM(o.final_price), 0) AS revenue
     FROM courses c
     LEFT JOIN orders o ON o.course_id = c.id AND o.status = 'paid'
     GROUP BY c.id
     ORDER BY sales DESC, revenue DESC
     LIMIT 5`,
  );
  const byStatus = Object.fromEntries(statusRows.map((row) => [row.status, row.total]));
  return {
    total: total.total || 0,
    published: byStatus.published || 0,
    draft: byStatus.draft || 0,
    totalRevenue: revenue.totalRevenue || 0,
    bestSellers,
  };
}

async function getDetailById(id) {
  try {
    const [rows] = await pool.query(
      `SELECT courses.*,
              COUNT(DISTINCT course_lessons.id) AS lesson_count,
              COUNT(DISTINCT enrollments.id) AS enrolled_count,
              COALESCE(AVG(CASE WHEN course_reviews.status = 'approved' THEN course_reviews.rating END), courses.rating, 0) AS avg_rating,
              COUNT(DISTINCT course_reviews.id) AS review_count
       FROM courses
       LEFT JOIN course_lessons ON course_lessons.course_id = courses.id
       LEFT JOIN enrollments ON enrollments.course_id = courses.id
       LEFT JOIN course_reviews ON course_reviews.course_id = courses.id AND course_reviews.status = 'approved'
       WHERE courses.id = ?
         AND COALESCE(courses.status, 'published') = 'published'
       GROUP BY courses.id`,
      [id],
    );

    return rows[0] || null;
  } catch (error) {
    logQueryError('getDetailById', error);
    throw new Error(`Cannot get course detail: ${error.message}`);
  }
}

async function getLessonsByCourse(courseId) {
  try {
    const [rows] = await pool.query(
      `SELECT course_lessons.*
       FROM course_lessons
       JOIN courses ON courses.id = course_lessons.course_id
       WHERE course_lessons.course_id = ?
         AND COALESCE(courses.status, 'published') = 'published'
         AND COALESCE(course_lessons.status, 'published') = 'published'
       ORDER BY sort_order ASC, episode_number ASC`,
      [courseId],
    );

    return rows;
  } catch (error) {
    logQueryError('getLessonsByCourse', error);
    throw new Error(`Cannot get course lessons: ${error.message}`);
  }
}

async function getReviewsByCourse(courseId) {
  try {
    const [rows] = await pool.query(
      `SELECT cr.*, u.username
       FROM course_reviews cr
       JOIN users u ON u.id = cr.user_id
       WHERE cr.course_id = ? AND cr.status = 'approved'
       ORDER BY cr.created_at DESC`,
      [courseId],
    );

    return rows;
  } catch (error) {
    logQueryError('getReviewsByCourse', error);
    throw new Error(`Cannot get course reviews: ${error.message}`);
  }
}

async function getCommentsByCourse(courseId) {
  try {
    const [rows] = await pool.query(
      `SELECT cc.*, u.username
       FROM course_comments cc
       JOIN users u ON u.id = cc.user_id
       WHERE cc.course_id = ? AND cc.status = 'visible'
       ORDER BY cc.created_at DESC`,
      [courseId],
    );

    return rows;
  } catch (error) {
    logQueryError('getCommentsByCourse', error);
    throw new Error(`Cannot get course comments: ${error.message}`);
  }
}

async function addReview({
  course_id,
  user_id,
  rating,
  comment,
}) {
  try {
    await pool.query(
      `INSERT INTO course_reviews (course_id, user_id, rating, comment)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         rating = VALUES(rating),
         comment = VALUES(comment),
         status = 'pending',
         created_at = NOW()`,
      [course_id, user_id, rating, comment],
    );

    const [rows] = await pool.query(
      `SELECT cr.*, u.username
       FROM course_reviews cr
       JOIN users u ON u.id = cr.user_id
       WHERE cr.course_id = ? AND cr.user_id = ?`,
      [course_id, user_id],
    );

    return rows[0] || null;
  } catch (error) {
    logQueryError('addReview', error);
    throw new Error(`Cannot add course review: ${error.message}`);
  }
}

async function getMyReview(courseId, userId) {
  try {
    const [rows] = await pool.query(
      `SELECT cr.*, u.username
       FROM course_reviews cr
       JOIN users u ON u.id = cr.user_id
       WHERE cr.course_id = ? AND cr.user_id = ?
       LIMIT 1`,
      [courseId, userId],
    );

    return rows[0] || null;
  } catch (error) {
    logQueryError('getMyReview', error);
    throw new Error(`Cannot get my course review: ${error.message}`);
  }
}

async function addComment({
  course_id,
  lesson_id = null,
  user_id,
  content,
}) {
  try {
    const [result] = await pool.query(
      `INSERT INTO course_comments (course_id, lesson_id, user_id, content)
       VALUES (?, ?, ?, ?)`,
      [course_id, lesson_id || null, user_id, content],
    );

    const [rows] = await pool.query(
      `SELECT cc.*, u.username
       FROM course_comments cc
       JOIN users u ON u.id = cc.user_id
       WHERE cc.id = ?`,
      [result.insertId],
    );

    return rows[0] || null;
  } catch (error) {
    logQueryError('addComment', error);
    throw new Error(`Cannot add course comment: ${error.message}`);
  }
}

async function checkEnrollment(userId, courseId) {
  try {
    const [rows] = await pool.query(
      `SELECT o.id
       FROM orders o
       WHERE o.user_id = ? AND o.course_id = ? AND o.status = 'paid'
       LIMIT 1`,
      [userId, courseId],
    );

    return rows.length > 0;
  } catch (error) {
    logQueryError('checkEnrollment', error);
    throw new Error(`Cannot check enrollment: ${error.message}`);
  }
}

module.exports = {
  getAll,
  getById,
  getFiltered,
  create,
  getDetailById,
  getLessonsByCourse,
  getReviewsByCourse,
  getMyReview,
  getCommentsByCourse,
  addReview,
  addComment,
  checkEnrollment,
  update,
  updateStatus,
  deleteById,
  getStats,
};
