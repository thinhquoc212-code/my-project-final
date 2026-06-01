function ok(res, data, message) {
  return res.json({ success: true, data, message });
}

function created(res, data, message = 'Tạo mới thành công') {
  return res.status(201).json({ success: true, data, message });
}

function bad(res, error) {
  return res.status(400).json({ success: false, error });
}

function notFound(res) {
  return res.status(404).json({ success: false, error: 'Không tìm thấy' });
}

function crudController(model, options = {}) {
  return {
    async getAll(req, res, next) {
      try {
        const result = await model.getAll(req.query);
        if (Array.isArray(result)) return ok(res, result);
        return res.json({ success: true, ...result });
      } catch (error) {
        return next(error);
      }
    },
    async getById(req, res, next) {
      try {
        const item = await model.getById(req.params.id);
        if (!item) return notFound(res);
        return ok(res, item);
      } catch (error) {
        return next(error);
      }
    },
    async create(req, res, next) {
      try {
        if (options.required?.some((field) => !req.body[field])) {
          return bad(res, 'Thiếu dữ liệu bắt buộc');
        }
        const item = await model.create(req.body);
        return created(res, item);
      } catch (error) {
        return next(error);
      }
    },
    async update(req, res, next) {
      try {
        const item = await model.update(req.params.id, req.body);
        if (!item) return notFound(res);
        return ok(res, item, 'Cập nhật thành công');
      } catch (error) {
        return next(error);
      }
    },
    async delete(req, res, next) {
      try {
        const deleted = await model.deleteById(req.params.id);
        if (!deleted) return notFound(res);
        return ok(res, { id: req.params.id }, 'Xoá thành công');
      } catch (error) {
        return next(error);
      }
    },
  };
}

module.exports = {
  ok,
  created,
  bad,
  notFound,
  crudController,
};
