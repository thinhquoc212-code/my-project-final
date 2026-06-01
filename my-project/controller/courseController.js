const Course = require('../model/Course');

function success(res, data, status = 200) {
  return res.status(status).json({ success: true, data });
}

function fail(res, status, error) {
  return res.status(status).json({ success: false, error });
}

async function getAll(req, res, next) {
  try {
    const { page = 1, limit = 12 } = req.query;
    const courses = await Course.getAll(page, limit);
    return success(res, courses);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  try {
    const course = await Course.getById(req.params.id);

    if (!course) {
      return fail(res, 404, 'Không tìm thấy khóa học');
    }

    return success(res, course);
  } catch (error) {
    return next(error);
  }
}

async function getFiltered(req, res, next) {
  try {
    const {
      lane,
      difficulty,
      is_free,
      sort = 'popular',
    } = req.query;
    const page = Number(req.query.page || 1);
    const limit = Math.min(24, Number(req.query.limit || 12));
    const allowedSorts = ['newest', 'popular', 'rating', 'free'];

    if (!Number.isInteger(page) || page < 1) {
      return fail(res, 400, 'page phải là số nguyên dương');
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 24) {
      return fail(res, 400, 'limit phải từ 1 đến 24');
    }

    if (!allowedSorts.includes(sort)) {
      return fail(res, 400, 'sort không hợp lệ');
    }

    const result = await Course.getFiltered({
      lane,
      difficulty,
      is_free,
      sort,
      page,
      limit,
    });

    return res.json({
      success: true,
      data: result.data,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    });
  } catch (error) {
    return next(error);
  }
}

async function getDetail(req, res, next) {
  try {
    const course = await Course.getDetailById(req.params.id);

    if (!course) {
      return fail(res, 404, 'Không tìm thấy khóa học');
    }

    const [
      lessons,
      reviews,
      comments,
    ] = await Promise.all([
      Course.getLessonsByCourse(req.params.id),
      Course.getReviewsByCourse(req.params.id),
      Course.getCommentsByCourse(req.params.id),
    ]);

    let hasAccess = Number(course.is_free) === 1;

    if (!hasAccess && req.user?.id) {
      hasAccess = await Course.checkEnrollment(req.user.id, req.params.id);
    }

    return success(res, {
      course,
      lessons,
      reviews,
      comments,
      hasAccess,
    });
  } catch (error) {
    return next(error);
  }
}

async function addReview(req, res, next) {
  try {
    const rating = Number(req.body.rating);
    const comment = String(req.body.comment || '').trim();

    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return fail(res, 400, 'Rating phải từ 1 đến 5');
    }

    if (!comment) {
      return fail(res, 400, 'Nội dung đánh giá không được để trống');
    }

    const review = await Course.addReview({
      course_id: req.params.id,
      user_id: req.user.id,
      rating,
      comment,
    });

    return res.status(201).json({
      success: true,
      message: 'Đánh giá đã gửi và đang chờ duyệt',
      data: review,
    });
  } catch (error) {
    return next(error);
  }
}

async function addComment(req, res, next) {
  try {
    const content = String(req.body.content || '').trim();

    if (!content) {
      return fail(res, 400, 'Nội dung bình luận không được để trống');
    }

    const comment = await Course.addComment({
      course_id: req.params.id,
      lesson_id: req.body.lesson_id || null,
      user_id: req.user.id,
      content,
    });

    return res.status(201).json({
      success: true,
      message: 'Bình luận thành công',
      data: comment,
    });
  } catch (error) {
    return next(error);
  }
}

async function getMyReview(req, res, next) {
  try {
    const review = await Course.getMyReview(req.params.id, req.user.id);
    return success(res, review);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAll,
  getFiltered,
  getById,
  getDetail,
  getMyReview,
  addReview,
  addComment,
};
