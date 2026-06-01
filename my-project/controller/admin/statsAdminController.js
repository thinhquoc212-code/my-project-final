const Stats = require('../../model/Stats');
const { ok } = require('./controllerUtils');

module.exports = {
  async getOverview(req, res, next) {
    try { return ok(res, await Stats.getOverview()); } catch (error) { return next(error); }
  },
  async getRevenueChart(req, res, next) {
    try { return ok(res, await Stats.getRevenueChart(req.query.year)); } catch (error) { return next(error); }
  },
  async getNewUsersChart(req, res, next) {
    try { return ok(res, await Stats.getNewUsersChart(req.query.year)); } catch (error) { return next(error); }
  },
  async getTopCourses(req, res, next) {
    try { return ok(res, await Stats.getTopCourses(req.query.limit)); } catch (error) { return next(error); }
  },
  async getTopPosts(req, res, next) {
    try { return ok(res, await Stats.getTopPosts(req.query.limit)); } catch (error) { return next(error); }
  },
};
