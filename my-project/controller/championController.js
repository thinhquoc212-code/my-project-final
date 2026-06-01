const NodeCache = require('node-cache');
const Champion = require('../model/Champion');
const BuildGuide = require('../model/BuildGuide');

const tierListCache = new NodeCache({ stdTTL: 300, checkperiod: 60 });

function success(res, data, status = 200) {
  return res.status(status).json({ success: true, data });
}

function fail(res, status, error) {
  return res.status(status).json({ success: false, error });
}

async function getAll(req, res, next) {
  try {
    const { lane, tier } = req.query;
    let champions;

    if (lane && tier) {
      const laneChampions = await Champion.getByLane(lane);
      champions = laneChampions.filter((champion) => champion.tier === tier);
    } else if (lane) {
      champions = await Champion.getByLane(lane);
    } else if (tier) {
      champions = await Champion.getByTier(tier);
    } else {
      champions = await Champion.getAll();
    }

    return success(res, champions);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  try {
    const champion = await Champion.getById(req.params.id);

    if (!champion) {
      return fail(res, 404, 'Không tìm thấy champion');
    }

    return success(res, champion);
  } catch (error) {
    return next(error);
  }
}

async function search(req, res, next) {
  try {
    const name = String(req.query.name || '').trim();

    if (!name || name.length < 2) {
      return fail(res, 400, 'Nhập ít nhất 2 ký tự để tìm kiếm');
    }

    if (name.length > 50) {
      return fail(res, 400, 'Từ khoá quá dài');
    }

    const results = await Champion.searchByName(name, 10);

    if (results.length === 0) {
      return res.json({
        success: true,
        data: [],
        message: 'Không tìm thấy tướng',
      });
    }

    return res.json({
      success: true,
      data: results,
      total: results.length,
    });
  } catch (error) {
    return next(error);
  }
}

async function getTierList(req, res, next) {
  try {
    const lane = req.query.lane || 'ALL';
    const cacheKey = `tierlist_${lane}`;
    const cachedTierList = tierListCache.get(cacheKey);

    if (cachedTierList) {
      return success(res, cachedTierList);
    }

    const tierList = await Champion.getGroupedByTier(req.query.lane);
    tierListCache.set(cacheKey, tierList);

    return success(res, tierList);
  } catch (error) {
    return next(error);
  }
}

async function getDetail(req, res, next) {
  try {
    const lane = (req.query.lane || 'ADC').toUpperCase();
    const champion = await Champion.getDetailById(req.params.id);

    if (!champion) {
      return fail(res, 404, 'Không tìm thấy champion');
    }

    const [guide, availableLanes] = await Promise.all([
      BuildGuide.getFullBuildGuide(champion.id, lane),
      BuildGuide.getAvailableLanes(champion.id),
    ]);

    return success(res, {
      champion: {
        ...champion,
        abilities: guide.abilities,
      },
      build: guide.build,
      runes: guide.runes,
      spells: guide.spells,
      skillOrder: guide.skillOrder,
      abilities: guide.abilities,
      counters: guide.counters,
      availableLanes,
    });
  } catch (error) {
    return next(error);
  }
}

async function getSpotlight(req, res, next) {
  try {
    const lane = req.query.lane ? String(req.query.lane).toUpperCase() : '';
    const spotlight = await Champion.getSpotlightByLane(lane);
    return success(res, spotlight);
  } catch (error) {
    return next(error);
  }
}

function invalidateTierListCache(lane) {
  if (lane) {
    tierListCache.del(`tierlist_${lane}`);
  }

  tierListCache.del('tierlist_ALL');
}

module.exports = {
  getAll,
  getById,
  getDetail,
  getSpotlight,
  search,
  getTierList,
  invalidateTierListCache,
};
