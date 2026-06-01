const { pool } = require('./adminUtils');
const User = require('./User');
const Course = require('./Course');
const Post = require('./Post');
const Order = require('./Order');
const Review = require('./Review');

async function getOverview() {
  const [users, courses, posts, orders, reviews] = await Promise.all([
    User.getStats(),
    Course.getStats(),
    Post.getStats(),
    Order.getStats(),
    Review.getStats(),
  ]);
  return { users, courses, posts, orders, reviews };
}

function fillMonths(rows, valueKey = 'total') {
  const byMonth = Object.fromEntries(rows.map((row) => [row.month, row]));
  return Array.from({ length: 12 }, (_, index) => ({
    month: index + 1,
    [valueKey]: Number(byMonth[index + 1]?.[valueKey] || 0),
  }));
}

async function getRevenueChart(year) {
  return Order.getRevenueByMonth(year || new Date().getFullYear());
}

async function getNewUsersChart(year) {
  const [rows] = await pool.query(
    `SELECT MONTH(created_at) AS month, COUNT(*) AS total
     FROM users
     WHERE YEAR(created_at) = ?
     GROUP BY MONTH(created_at)`,
    [year || new Date().getFullYear()],
  );
  return fillMonths(rows, 'total');
}

async function getTopCourses(limit = 5) {
  const [rows] = await pool.query(
    `SELECT c.title, COUNT(o.id) AS sales, COALESCE(SUM(o.final_price), 0) AS revenue
     FROM courses c
     JOIN orders o ON o.course_id = c.id
     WHERE o.status = 'paid'
     GROUP BY c.id
     ORDER BY sales DESC
     LIMIT ?`,
    [Number(limit) || 5],
  );
  return rows;
}

async function getTopPosts(limit = 5) {
  const [rows] = await pool.query(
    `SELECT title, views, created_at
     FROM posts
     ORDER BY views DESC
     LIMIT ?`,
    [Number(limit) || 5],
  );
  return rows;
}

module.exports = {
  getOverview,
  getRevenueChart,
  getNewUsersChart,
  getTopCourses,
  getTopPosts,
};
