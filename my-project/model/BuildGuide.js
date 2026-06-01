const pool = require('./db');

function logQueryError(functionName, error) {
  console.error(`[BuildGuide.${functionName}]`, error);
}

function normalizeLane(lane = 'ADC') {
  return String(lane || 'ADC').toUpperCase();
}

function toJson(value) {
  if (!value) return null;
  return typeof value === 'string' ? value : JSON.stringify(value);
}

async function getBuildByChampionAndLane(championId, lane) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM champion_builds
       WHERE champion_id = ? AND lane = ? AND COALESCE(is_active, 1) = 1
       LIMIT 1`,
      [championId, normalizeLane(lane)],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('getBuildByChampionAndLane', error);
    throw new Error(`Cannot get build: ${error.message}`);
  }
}

async function upsertBuild(championId, lane, data = {}) {
  try {
    const values = {
      build_name: data.build_name || 'Recommended Build',
      item_1: data.item_1 || null,
      item_1_img: data.item_1_img || null,
      item_2: data.item_2 || null,
      item_2_img: data.item_2_img || null,
      item_3: data.item_3 || null,
      item_3_img: data.item_3_img || null,
      item_4: data.item_4 || null,
      item_4_img: data.item_4_img || null,
      item_5: data.item_5 || null,
      item_5_img: data.item_5_img || null,
      item_6: data.item_6 || null,
      item_6_img: data.item_6_img || null,
      boots: data.boots || null,
      boots_img: data.boots_img || null,
      situational_1: data.situational_1 || null,
      situational_1_img: data.situational_1_img || null,
      situational_2: data.situational_2 || null,
      situational_2_img: data.situational_2_img || null,
      win_rate: Number(data.win_rate) || 0,
      pick_rate: Number(data.pick_rate) || 0,
      patch: data.patch || null,
      note: data.note || null,
    };
    const columns = Object.keys(values);

    await pool.query(
      `INSERT INTO champion_builds (champion_id, lane, ${columns.join(', ')})
       VALUES (?, ?, ${columns.map(() => '?').join(', ')})
       ON DUPLICATE KEY UPDATE
         ${columns.map((column) => `${column} = VALUES(${column})`).join(', ')},
         is_active = 1`,
      [championId, normalizeLane(lane), ...columns.map((column) => values[column])],
    );

    return getBuildByChampionAndLane(championId, lane);
  } catch (error) {
    logQueryError('upsertBuild', error);
    throw new Error(`Cannot save build: ${error.message}`);
  }
}

async function getRunesByChampionAndLane(championId, lane) {
  try {
    const [rows] = await pool.query(
      `SELECT *,
              COALESCE(primary_rune_1, rune_1) AS primary_rune_1,
              COALESCE(primary_rune_1_img, rune_1_img) AS primary_rune_1_img,
              COALESCE(primary_rune_2, rune_2) AS primary_rune_2,
              COALESCE(primary_rune_2_img, rune_2_img) AS primary_rune_2_img,
              COALESCE(primary_rune_3, rune_3) AS primary_rune_3,
              COALESCE(primary_rune_3_img, rune_3_img) AS primary_rune_3_img
       FROM champion_runes
       WHERE champion_id = ? AND lane = ? AND COALESCE(is_active, 1) = 1
       LIMIT 1`,
      [championId, normalizeLane(lane)],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('getRunesByChampionAndLane', error);
    throw new Error(`Cannot get runes: ${error.message}`);
  }
}

async function upsertRunes(championId, lane, data = {}) {
  try {
    const values = {
      primary_tree: data.primary_tree || null,
      keystone: data.keystone || null,
      keystone_img: data.keystone_img || null,
      primary_rune_1: data.primary_rune_1 || null,
      primary_rune_1_img: data.primary_rune_1_img || null,
      primary_rune_2: data.primary_rune_2 || null,
      primary_rune_2_img: data.primary_rune_2_img || null,
      primary_rune_3: data.primary_rune_3 || null,
      primary_rune_3_img: data.primary_rune_3_img || null,
      rune_1: data.primary_rune_1 || null,
      rune_1_img: data.primary_rune_1_img || null,
      rune_2: data.primary_rune_2 || null,
      rune_2_img: data.primary_rune_2_img || null,
      rune_3: data.primary_rune_3 || null,
      rune_3_img: data.primary_rune_3_img || null,
      secondary_tree: data.secondary_tree || null,
      secondary_rune_1: data.secondary_rune_1 || null,
      secondary_rune_1_img: data.secondary_rune_1_img || null,
      secondary_rune_2: data.secondary_rune_2 || null,
      secondary_rune_2_img: data.secondary_rune_2_img || null,
      shard_1: data.shard_1 || 'Adaptive Force',
      shard_2: data.shard_2 || 'Adaptive Force',
      shard_3: data.shard_3 || 'Armor',
      win_rate: Number(data.win_rate) || 0,
      patch: data.patch || null,
      note: data.note || null,
    };
    const columns = Object.keys(values);

    await pool.query(
      `INSERT INTO champion_runes (champion_id, lane, ${columns.join(', ')})
       VALUES (?, ?, ${columns.map(() => '?').join(', ')})
       ON DUPLICATE KEY UPDATE
         ${columns.map((column) => `${column} = VALUES(${column})`).join(', ')},
         is_active = 1`,
      [championId, normalizeLane(lane), ...columns.map((column) => values[column])],
    );

    return getRunesByChampionAndLane(championId, lane);
  } catch (error) {
    logQueryError('upsertRunes', error);
    throw new Error(`Cannot save runes: ${error.message}`);
  }
}

async function getSpellsByChampionAndLane(championId, lane) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM champion_spells
       WHERE champion_id = ? AND lane = ? AND COALESCE(is_active, 1) = 1
       LIMIT 1`,
      [championId, normalizeLane(lane)],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('getSpellsByChampionAndLane', error);
    throw new Error(`Cannot get spells: ${error.message}`);
  }
}

async function upsertSpells(championId, lane, data = {}) {
  try {
    const values = {
      spell_1: data.spell_1 || null,
      spell_1_img: data.spell_1_img || null,
      spell_2: data.spell_2 || null,
      spell_2_img: data.spell_2_img || null,
      win_rate: Number(data.win_rate) || 0,
      patch: data.patch || null,
      note: data.note || null,
    };
    const columns = Object.keys(values);

    await pool.query(
      `INSERT INTO champion_spells (champion_id, lane, ${columns.join(', ')})
       VALUES (?, ?, ${columns.map(() => '?').join(', ')})
       ON DUPLICATE KEY UPDATE
         ${columns.map((column) => `${column} = VALUES(${column})`).join(', ')},
         is_active = 1`,
      [championId, normalizeLane(lane), ...columns.map((column) => values[column])],
    );

    return getSpellsByChampionAndLane(championId, lane);
  } catch (error) {
    logQueryError('upsertSpells', error);
    throw new Error(`Cannot save spells: ${error.message}`);
  }
}

async function getSkillOrderByChampionAndLane(championId, lane) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM champion_skill_order
       WHERE champion_id = ? AND lane = ? AND COALESCE(is_active, 1) = 1
       LIMIT 1`,
      [championId, normalizeLane(lane)],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('getSkillOrderByChampionAndLane', error);
    throw new Error(`Cannot get skill order: ${error.message}`);
  }
}

async function upsertSkillOrder(championId, lane, data = {}) {
  try {
    const values = {
      skill_priority: data.skill_priority || null,
      max_first: data.max_first || null,
      levels: toJson(data.levels),
      patch: data.patch || null,
      note: data.note || null,
    };
    const columns = Object.keys(values);

    await pool.query(
      `INSERT INTO champion_skill_order (champion_id, lane, ${columns.join(', ')})
       VALUES (?, ?, ${columns.map(() => '?').join(', ')})
       ON DUPLICATE KEY UPDATE
         ${columns.map((column) => `${column} = VALUES(${column})`).join(', ')},
         is_active = 1`,
      [championId, normalizeLane(lane), ...columns.map((column) => values[column])],
    );

    return getSkillOrderByChampionAndLane(championId, lane);
  } catch (error) {
    logQueryError('upsertSkillOrder', error);
    throw new Error(`Cannot save skill order: ${error.message}`);
  }
}

async function getAbilitiesByChampion(championId) {
  try {
    const [rows] = await pool.query(
      `SELECT id, ability_key, name, description, image_url, cooldown, cost, \`range\`
       FROM champion_abilities
       WHERE champion_id = ?
       ORDER BY FIELD(ability_key, 'P', 'Q', 'W', 'E', 'R')`,
      [championId],
    );
    return rows;
  } catch (error) {
    logQueryError('getAbilitiesByChampion', error);
    throw new Error(`Cannot get abilities: ${error.message}`);
  }
}

async function upsertAbility(championId, abilityKey, data = {}) {
  try {
    await pool.query(
      `INSERT INTO champion_abilities
         (champion_id, ability_key, name, description, image_url, cooldown, cost, \`range\`)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         name = VALUES(name),
         description = VALUES(description),
         image_url = VALUES(image_url),
         cooldown = VALUES(cooldown),
         cost = VALUES(cost),
         \`range\` = VALUES(\`range\`)`,
      [
        championId,
        abilityKey,
        data.name || null,
        data.description || null,
        data.image_url || null,
        data.cooldown || null,
        data.cost || null,
        data.range || null,
      ],
    );
  } catch (error) {
    logQueryError('upsertAbility', error);
    throw new Error(`Cannot save ability: ${error.message}`);
  }
}

async function upsertAllAbilities(championId, abilities = []) {
  await Promise.all(
    abilities.map((ability) => upsertAbility(championId, ability.ability_key || ability.key, ability)),
  );
  return getAbilitiesByChampion(championId);
}

async function getCountersByChampion(championId) {
  try {
    const [rows] = await pool.query(
      `SELECT cc.id AS counter_id,
              cc.type,
              cc.win_rate_vs,
              cc.note,
              c.id,
              c.name,
              c.title,
              c.lane,
              c.tier,
              c.image_url
       FROM champion_counters cc
       JOIN champions c ON c.id = cc.counter_champion_id
       WHERE cc.champion_id = ?
       ORDER BY cc.type, cc.win_rate_vs DESC`,
      [championId],
    );

    return rows.reduce((result, row) => {
      const counter = {
        counter_id: row.counter_id,
        id: row.counter_id,
        champion_id: row.id,
        counter_champion_id: row.id,
        name: row.name,
        title: row.title,
        lane: row.lane,
        tier: row.tier,
        image_url: row.image_url,
        win_rate_vs: row.win_rate_vs,
        note: row.note,
      };

      if (row.type === 'strong_against') {
        result.strongAgainst.push(counter);
      } else {
        result.weakAgainst.push(counter);
      }

      return result;
    }, { strongAgainst: [], weakAgainst: [] });
  } catch (error) {
    logQueryError('getCountersByChampion', error);
    throw new Error(`Cannot get counters: ${error.message}`);
  }
}

async function addCounter(championId, counterChampionId, type, winRateVs, note) {
  try {
    const [result] = await pool.query(
      `INSERT INTO champion_counters
         (champion_id, counter_champion_id, type, win_rate_vs, note)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         win_rate_vs = VALUES(win_rate_vs),
         note = VALUES(note)`,
      [championId, counterChampionId, type, Number(winRateVs) || 0, note || null],
    );
    return result;
  } catch (error) {
    logQueryError('addCounter', error);
    throw new Error(`Cannot add counter: ${error.message}`);
  }
}

async function deleteCounter(id) {
  try {
    await pool.query('DELETE FROM champion_counters WHERE id = ?', [id]);
  } catch (error) {
    logQueryError('deleteCounter', error);
    throw new Error(`Cannot delete counter: ${error.message}`);
  }
}

async function updateCounter(id, data = {}) {
  try {
    await pool.query(
      'UPDATE champion_counters SET win_rate_vs = ?, note = ? WHERE id = ?',
      [Number(data.win_rate_vs) || 0, data.note || null, id],
    );
  } catch (error) {
    logQueryError('updateCounter', error);
    throw new Error(`Cannot update counter: ${error.message}`);
  }
}

async function getFullBuildGuide(championId, lane) {
  const [
    build,
    runes,
    spells,
    skillOrder,
    abilities,
    counters,
  ] = await Promise.all([
    getBuildByChampionAndLane(championId, lane),
    getRunesByChampionAndLane(championId, lane),
    getSpellsByChampionAndLane(championId, lane),
    getSkillOrderByChampionAndLane(championId, lane),
    getAbilitiesByChampion(championId),
    getCountersByChampion(championId),
  ]);

  return {
    build,
    runes,
    spells,
    skillOrder,
    abilities,
    counters,
  };
}

async function getAvailableLanes(championId) {
  try {
    const [rows] = await pool.query(
      `SELECT DISTINCT lane
       FROM champion_builds
       WHERE champion_id = ? AND COALESCE(is_active, 1) = 1
       ORDER BY FIELD(lane, 'TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT')`,
      [championId],
    );
    return rows.map((row) => row.lane);
  } catch (error) {
    logQueryError('getAvailableLanes', error);
    throw new Error(`Cannot get available lanes: ${error.message}`);
  }
}

module.exports = {
  getBuildByChampionAndLane,
  upsertBuild,
  getRunesByChampionAndLane,
  upsertRunes,
  getSpellsByChampionAndLane,
  upsertSpells,
  getSkillOrderByChampionAndLane,
  upsertSkillOrder,
  getAbilitiesByChampion,
  upsertAbility,
  upsertAllAbilities,
  getCountersByChampion,
  addCounter,
  deleteCounter,
  updateCounter,
  getFullBuildGuide,
  getAvailableLanes,
};
