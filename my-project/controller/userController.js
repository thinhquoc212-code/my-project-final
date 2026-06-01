const User = require('../model/User');
const pool = require('../model/db');

function fail(res, status, error) {
  return res.status(status).json({ success: false, error });
}

async function getProfile(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.status === 'banned') {
      return fail(res, 403, 'Tài khoản bị khoá');
    }
    return res.json({ success: true, data: user });
  } catch (error) {
    return next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    const user = await User.update(req.user.id, {
      username: req.body.username,
      email: req.body.email,
      avatar_url: req.body.avatar_url,
    });
    return res.json({ success: true, data: user });
  } catch (error) {
    return next(error);
  }
}

async function getMyCourses(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT DISTINCT c.id, c.title, c.description, c.thumbnail_url, c.instructor,
              c.champion_focus, c.lane, c.difficulty, c.price, c.video_count,
              c.duration_hours, c.rating, c.updated_patch, e.enrolled_at,
              o.order_code, o.final_price,
              COALESCE(e.enrolled_at, o.created_at, c.created_at) AS access_at
       FROM courses c
       LEFT JOIN enrollments e ON e.course_id = c.id AND e.user_id = ?
       LEFT JOIN orders o ON o.course_id = c.id AND o.user_id = ? AND o.status = 'paid'
       WHERE COALESCE(c.status, 'published') = 'published'
         AND (e.id IS NOT NULL OR o.id IS NOT NULL OR c.is_free = 1)
       ORDER BY access_at DESC`,
      [req.user.id, req.user.id],
    );
    return res.json({ success: true, data: rows });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getProfile,
  updateProfile,
  getMyCourses,
};
