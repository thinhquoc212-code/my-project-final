const BuildGuide = require('../../model/BuildGuide');

const lanes = ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'];
const counterTypes = ['strong_against', 'weak_against'];
const abilityKeys = ['P', 'Q', 'W', 'E', 'R'];

function ok(res, data, message) {
  return res.json({ success: true, message, data });
}

function badRequest(res, error) {
  return res.status(400).json({ success: false, error });
}

function normalizeLane(lane) {
  return String(lane || 'ADC').toUpperCase();
}

function itemValue(items = [], index, key) {
  return items[index]?.[key] || null;
}

async function getBuildGuide(req, res, next) {
  try {
    const championId = req.params.championId;
    const lane = normalizeLane(req.query.lane);
    const [guide, availableLanes] = await Promise.all([
      BuildGuide.getFullBuildGuide(championId, lane),
      BuildGuide.getAvailableLanes(championId),
    ]);

    return ok(res, {
      ...guide,
      availableLanes,
    });
  } catch (error) {
    return next(error);
  }
}

async function saveBuild(req, res, next) {
  try {
    const lane = normalizeLane(req.body.lane);
    const items = req.body.items || [];
    const boots = req.body.boots || {};
    const situational = req.body.situational || [];

    if (!lanes.includes(lane)) return badRequest(res, 'Lane is required');
    if (!items.some((item) => item?.name)) return badRequest(res, 'At least one item is required');

    const data = {
      build_name: req.body.build_name,
      item_1: itemValue(items, 0, 'name'),
      item_1_img: itemValue(items, 0, 'img'),
      item_2: itemValue(items, 1, 'name'),
      item_2_img: itemValue(items, 1, 'img'),
      item_3: itemValue(items, 2, 'name'),
      item_3_img: itemValue(items, 2, 'img'),
      item_4: itemValue(items, 3, 'name'),
      item_4_img: itemValue(items, 3, 'img'),
      item_5: itemValue(items, 4, 'name'),
      item_5_img: itemValue(items, 4, 'img'),
      item_6: itemValue(items, 5, 'name'),
      item_6_img: itemValue(items, 5, 'img'),
      boots: boots.name,
      boots_img: boots.img,
      situational_1: itemValue(situational, 0, 'name'),
      situational_1_img: itemValue(situational, 0, 'img'),
      situational_2: itemValue(situational, 1, 'name'),
      situational_2_img: itemValue(situational, 1, 'img'),
      win_rate: req.body.win_rate,
      pick_rate: req.body.pick_rate,
      patch: req.body.patch,
      note: req.body.note,
    };

    const build = await BuildGuide.upsertBuild(req.params.championId, lane, data);
    return ok(res, build, 'Lưu build thành công');
  } catch (error) {
    return next(error);
  }
}

async function saveRunes(req, res, next) {
  try {
    const lane = normalizeLane(req.body.lane);
    const primaryRunes = req.body.primary_runes || [];
    const secondaryRunes = req.body.secondary_runes || [];
    const shards = req.body.shards || [];
    const keystone = req.body.keystone || {};

    if (!lanes.includes(lane)) return badRequest(res, 'Lane is required');
    if (!keystone.name) return badRequest(res, 'Keystone is required');

    const runes = await BuildGuide.upsertRunes(req.params.championId, lane, {
      primary_tree: req.body.primary_tree,
      keystone: keystone.name,
      keystone_img: keystone.img,
      primary_rune_1: itemValue(primaryRunes, 0, 'name'),
      primary_rune_1_img: itemValue(primaryRunes, 0, 'img'),
      primary_rune_2: itemValue(primaryRunes, 1, 'name'),
      primary_rune_2_img: itemValue(primaryRunes, 1, 'img'),
      primary_rune_3: itemValue(primaryRunes, 2, 'name'),
      primary_rune_3_img: itemValue(primaryRunes, 2, 'img'),
      secondary_tree: req.body.secondary_tree,
      secondary_rune_1: itemValue(secondaryRunes, 0, 'name'),
      secondary_rune_1_img: itemValue(secondaryRunes, 0, 'img'),
      secondary_rune_2: itemValue(secondaryRunes, 1, 'name'),
      secondary_rune_2_img: itemValue(secondaryRunes, 1, 'img'),
      shard_1: shards[0],
      shard_2: shards[1],
      shard_3: shards[2],
      win_rate: req.body.win_rate,
      patch: req.body.patch,
      note: req.body.note,
    });

    return ok(res, runes, 'Lưu runes thành công');
  } catch (error) {
    return next(error);
  }
}

async function saveSpells(req, res, next) {
  try {
    const lane = normalizeLane(req.body.lane);
    const spell1 = req.body.spell_1 || {};
    const spell2 = req.body.spell_2 || {};

    if (!lanes.includes(lane)) return badRequest(res, 'Lane is required');
    if (!spell1.name || !spell2.name) return badRequest(res, 'Both spells are required');

    const spells = await BuildGuide.upsertSpells(req.params.championId, lane, {
      spell_1: spell1.name,
      spell_1_img: spell1.img,
      spell_2: spell2.name,
      spell_2_img: spell2.img,
      win_rate: req.body.win_rate,
      patch: req.body.patch,
      note: req.body.note,
    });

    return ok(res, spells, 'Lưu spells thành công');
  } catch (error) {
    return next(error);
  }
}

async function saveSkillOrder(req, res, next) {
  try {
    const lane = normalizeLane(req.body.lane);
    const levels = req.body.levels || {};

    if (!lanes.includes(lane)) return badRequest(res, 'Lane is required');
    if (Array.from({ length: 18 }).some((_, index) => !levels[String(index + 1)])) {
      return badRequest(res, 'Skill order must include all 18 levels');
    }

    const skillOrder = await BuildGuide.upsertSkillOrder(req.params.championId, lane, {
      skill_priority: req.body.skill_priority,
      max_first: req.body.max_first,
      levels,
      patch: req.body.patch,
      note: req.body.note,
    });

    return ok(res, skillOrder, 'Lưu skill order thành công');
  } catch (error) {
    return next(error);
  }
}

async function saveAbilities(req, res, next) {
  try {
    const abilities = req.body.abilities || [];
    const keys = abilities.map((ability) => ability.key || ability.ability_key);

    if (abilityKeys.some((key) => !keys.includes(key))) {
      return badRequest(res, 'Abilities must include P, Q, W, E, R');
    }
    if (abilities.some((ability) => !ability.name || !ability.description)) {
      return badRequest(res, 'Ability name and description are required');
    }

    const savedAbilities = await BuildGuide.upsertAllAbilities(req.params.championId, abilities);
    return ok(res, savedAbilities, 'Lưu abilities thành công');
  } catch (error) {
    return next(error);
  }
}

async function getCounters(req, res, next) {
  try {
    const counters = await BuildGuide.getCountersByChampion(req.params.championId);
    return ok(res, counters);
  } catch (error) {
    return next(error);
  }
}

async function addCounter(req, res, next) {
  try {
    const { counter_champion_id, type, win_rate_vs, note } = req.body;
    if (!counter_champion_id) return badRequest(res, 'Counter champion is required');
    if (!counterTypes.includes(type)) return badRequest(res, 'Invalid counter type');

    await BuildGuide.addCounter(req.params.championId, counter_champion_id, type, win_rate_vs, note);
    const counters = await BuildGuide.getCountersByChampion(req.params.championId);
    return ok(res, counters, 'Thêm counter thành công');
  } catch (error) {
    return next(error);
  }
}

async function deleteCounter(req, res, next) {
  try {
    await BuildGuide.deleteCounter(req.params.counterId);
    return ok(res, null, 'Xoá counter thành công');
  } catch (error) {
    return next(error);
  }
}

async function updateCounter(req, res, next) {
  try {
    await BuildGuide.updateCounter(req.params.counterId, req.body);
    return ok(res, null, 'Cập nhật counter thành công');
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getBuildGuide,
  saveBuild,
  saveRunes,
  saveSpells,
  saveSkillOrder,
  saveAbilities,
  getCounters,
  addCounter,
  deleteCounter,
  updateCounter,
};
