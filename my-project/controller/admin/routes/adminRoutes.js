const express = require('express');
const adminAuth = require('../../middlewares/adminAuth');
const adminOnly = require('../../middlewares/adminOnly');
const auth = require('../adminAuthController');
const stats = require('../statsAdminController');
const users = require('../userAdminController');
const champions = require('../championAdminController');
const items = require('../itemAdminController');
const runes = require('../runeAdminController');
const posts = require('../postAdminController');
const postCategories = require('../postCategoryAdminController');
const courses = require('../courseAdminController');
const courseCategories = require('../courseCategoryAdminController');
const lessons = require('../lessonAdminController');
const orders = require('../orderAdminController');
const payments = require('../paymentAdminController');
const reviews = require('../reviewAdminController');
const comments = require('../commentAdminController');
const vouchers = require('../voucherAdminController');
const banners = require('../bannerAdminController');
const buildGuideAdminRoutes = require('./buildGuideAdminRoutes');

const router = express.Router();

router.post('/auth/login', auth.login);
router.use(adminAuth);

router.get('/stats/overview', stats.getOverview);
router.get('/stats/revenue', stats.getRevenueChart);
router.get('/stats/users', stats.getNewUsersChart);
router.get('/stats/top-courses', stats.getTopCourses);
router.get('/stats/top-posts', stats.getTopPosts);

router.get('/users', users.getAll);
router.post('/users', adminOnly, users.create);
router.get('/users/:id', users.getById);
router.put('/users/:id', adminOnly, users.update);
router.patch('/users/:id/role', adminOnly, users.updateRole);
router.patch('/users/:id/status', adminOnly, users.updateStatus);
router.delete('/users/:id', adminOnly, users.delete);

router.get('/champions', champions.getAll);
router.post('/champions', champions.create);
router.get('/champions/:id', champions.getById);
router.put('/champions/:id', champions.update);
router.patch('/champions/:id/visibility', champions.updateVisibility);
router.delete('/champions/:id', adminOnly, champions.delete);
router.use('/champions/:championId/build-guide', buildGuideAdminRoutes);

router.get('/items', items.getAll);
router.post('/items', items.create);
router.get('/items/:id', items.getById);
router.put('/items/:id', items.update);
router.delete('/items/:id', adminOnly, items.delete);

router.get('/runes', runes.getAll);
router.post('/runes', runes.create);
router.get('/runes/:id', runes.getById);
router.put('/runes/:id', runes.update);
router.delete('/runes/:id', adminOnly, runes.delete);

router.get('/post-categories', postCategories.getAll);
router.post('/post-categories', adminOnly, postCategories.create);
router.put('/post-categories/:id', adminOnly, postCategories.update);
router.delete('/post-categories/:id', adminOnly, postCategories.delete);

router.get('/posts', posts.getAll);
router.post('/posts', posts.create);
router.get('/posts/:id', posts.getById);
router.put('/posts/:id', posts.update);
router.patch('/posts/:id/status', posts.updateStatus);
router.patch('/posts/:id/featured', posts.setFeatured);
router.delete('/posts/:id', posts.delete);

router.get('/course-categories', courseCategories.getAll);
router.post('/course-categories', adminOnly, courseCategories.create);
router.put('/course-categories/:id', adminOnly, courseCategories.update);
router.delete('/course-categories/:id', adminOnly, courseCategories.delete);

router.get('/courses', courses.getAll);
router.post('/courses', courses.create);
router.get('/courses/:id', courses.getById);
router.put('/courses/:id', courses.update);
router.patch('/courses/:id/status', courses.updateStatus);
router.delete('/courses/:id', courses.delete);

router.get('/courses/:id/lessons', lessons.getByCourse);
router.post('/courses/:id/lessons', lessons.createForCourse);
router.get('/lessons/:id', lessons.getById);
router.put('/lessons/:id', lessons.update);
router.delete('/lessons/:id', lessons.delete);

router.get('/orders', orders.getAll);
router.get('/orders/:id', orders.getById);
router.patch('/orders/:id/status', adminOnly, orders.updateStatus);

router.get('/payments', payments.getAll);
router.patch('/payments/:id', adminOnly, payments.update);

router.get('/reviews', reviews.getAll);
router.patch('/reviews/:id/status', reviews.updateStatus);
router.delete('/reviews/:id', adminOnly, reviews.delete);

router.get('/comments', comments.getAll);
router.patch('/comments/:id/status', comments.updateStatus);
router.delete('/comments/:id', adminOnly, comments.delete);

router.get('/vouchers', vouchers.getAll);
router.post('/vouchers', adminOnly, vouchers.create);
router.get('/vouchers/:id', vouchers.getById);
router.put('/vouchers/:id', adminOnly, vouchers.update);
router.delete('/vouchers/:id', adminOnly, vouchers.delete);

router.get('/banners', banners.getAll);
router.post('/banners', adminOnly, banners.create);
router.put('/banners/:id', adminOnly, banners.update);
router.delete('/banners/:id', adminOnly, banners.delete);

module.exports = router;
