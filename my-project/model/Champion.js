const pool = require('./db');
const {
  pagedQuery,
  createRow,
  updateRow,
  deleteById: deleteRow,
} = require('./adminUtils');

function logQueryError(functionName, error) {
  console.error(`[Champion.${functionName}]`, error);
}

async function getAll(filters) {
  if (filters && typeof filters === 'object') {
    const {
      lane,
      tier,
      search,
      is_visible,
      page = 1,
      limit = 10,
    } = filters;
    const where = [];
    const params = [];

    if (lane) {
      where.push('c.lane = ?');
      params.push(lane);
    }
    if (tier) {
      where.push('c.tier = ?');
      params.push(tier);
    }
    if (is_visible !== undefined && is_visible !== '') {
      where.push('c.is_visible = ?');
      params.push(Number(is_visible));
    }
    if (search) {
      where.push('(c.name LIKE CONCAT("%", ?, "%") OR c.title LIKE CONCAT("%", ?, "%"))');
      params.push(search, search);
    }

    return pagedQuery({
      select: `SELECT c.*,
                      CASE WHEN EXISTS (
                        SELECT 1 FROM champion_builds cb
                        WHERE cb.champion_id = c.id AND COALESCE(cb.is_active, 1) = 1
                      ) THEN 1 ELSE 0 END AS has_build`,
      from: 'FROM champions c',
      where,
      params,
      orderBy: 'c.tier ASC, c.name ASC',
      page,
      limit,
      countDistinct: 'c.id',
    });
  }

  try {
    const [rows] = await pool.query('SELECT * FROM champions WHERE COALESCE(is_visible, 1) = 1 ORDER BY tier, name');
    return rows;
  } catch (error) {
    logQueryError('getAll', error);
    throw new Error(`Cannot get champions: ${error.message}`);
  }
}

async function create({
  name,
  title,
  lane,
  tier,
  difficulty,
  image_url,
  description,
  tags,
}) {
  return createRow(
    'champions',
    ['name', 'title', 'lane', 'tier', 'difficulty', 'image_url', 'description', 'tags'],
    { name, title, lane, tier, difficulty, image_url, description, tags },
  );
}

async function update(id, fields) {
  return updateRow(
    'champions',
    id,
    ['name', 'title', 'lane', 'tier', 'difficulty', 'image_url', 'description', 'tags'],
    fields,
  );
}

async function updateVisibility(id, is_visible) {
  return updateRow('champions', id, ['is_visible'], { is_visible: Number(is_visible) });
}

async function deleteById(id) {
  return deleteRow('champions', id);
}

async function getById(id) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM champions
       WHERE COALESCE(is_visible, 1) = 1
         AND (
           id = ?
           OR LOWER(REPLACE(REPLACE(name, ' ', '-'), '''', '')) = LOWER(?)
         )`,
      [id, id],
    );
    return rows[0] || null;
  } catch (error) {
    logQueryError('getById', error);
    throw new Error(`Cannot get champion by id: ${error.message}`);
  }
}

async function getDetailById(id) {
  try {
    const champion = await getById(id);

    if (!champion) {
      return null;
    }

    const [abilities] = await pool.query(
      `SELECT ability_key, name, description, image_url, cooldown, cost, \`range\`
       FROM champion_abilities
       WHERE champion_id = ?
       ORDER BY FIELD(ability_key, 'P', 'Q', 'W', 'E', 'R')`,
      [champion.id],
    );

    return {
      ...champion,
      abilities,
    };
  } catch (error) {
    logQueryError('getDetailById', error);
    throw new Error(`Cannot get champion detail: ${error.message}`);
  }
}

async function getBuildByChampionAndLane(championId, lane) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM champion_builds
       WHERE champion_id = ? AND lane = ?
       ORDER BY created_at DESC
       LIMIT 1`,
      [championId, lane],
    );

    return rows[0] || null;
  } catch (error) {
    logQueryError('getBuildByChampionAndLane', error);
    throw new Error(`Cannot get champion build: ${error.message}`);
  }
}

async function getRunesByChampionAndLane(championId, lane) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM champion_runes
       WHERE champion_id = ? AND lane = ?
       ORDER BY created_at DESC
       LIMIT 1`,
      [championId, lane],
    );

    return rows[0] || null;
  } catch (error) {
    logQueryError('getRunesByChampionAndLane', error);
    throw new Error(`Cannot get champion runes: ${error.message}`);
  }
}

async function getSpellsByChampionAndLane(championId, lane) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM champion_spells
       WHERE champion_id = ? AND lane = ?
       LIMIT 1`,
      [championId, lane],
    );

    return rows[0] || null;
  } catch (error) {
    logQueryError('getSpellsByChampionAndLane', error);
    throw new Error(`Cannot get champion spells: ${error.message}`);
  }
}

async function getSkillOrderByChampionAndLane(championId, lane) {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM champion_skill_order
       WHERE champion_id = ? AND lane = ?
       LIMIT 1`,
      [championId, lane],
    );

    return rows[0] || null;
  } catch (error) {
    logQueryError('getSkillOrderByChampionAndLane', error);
    throw new Error(`Cannot get champion skill order: ${error.message}`);
  }
}

async function getCounters(championId) {
  try {
    const [rows] = await pool.query(
      `SELECT
          cc.type,
          cc.win_rate_vs,
          c.id,
          c.name,
          c.title,
          c.lane,
          c.tier,
          c.image_url
       FROM champion_counters cc
       JOIN champions c ON c.id = cc.counter_champion_id
       WHERE cc.champion_id = ?
         AND COALESCE(c.is_visible, 1) = 1
       ORDER BY cc.type, cc.win_rate_vs DESC`,
      [championId],
    );

    return rows.reduce((result, row) => {
      const counter = {
        id: row.id,
        name: row.name,
        title: row.title,
        lane: row.lane,
        tier: row.tier,
        image_url: row.image_url,
        win_rate_vs: row.win_rate_vs,
      };

      if (row.type === 'strong_against') {
        result.strongAgainst.push(counter);
      } else {
        result.weakAgainst.push(counter);
      }

      return result;
    }, { strongAgainst: [], weakAgainst: [] });
  } catch (error) {
    logQueryError('getCounters', error);
    throw new Error(`Cannot get champion counters: ${error.message}`);
  }
}

async function getByLane(lane) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM champions WHERE lane = ? AND COALESCE(is_visible, 1) = 1 ORDER BY tier',
      [lane],
    );
    return rows;
  } catch (error) {
    logQueryError('getByLane', error);
    throw new Error(`Cannot get champions by lane: ${error.message}`);
  }
}

async function getByTier(tier) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM champions WHERE tier = ? AND COALESCE(is_visible, 1) = 1',
      [tier],
    );
    return rows;
  } catch (error) {
    logQueryError('getByTier', error);
    throw new Error(`Cannot get champions by tier: ${error.message}`);
  }
}

async function searchByName(keyword, limit = 10) {
  const trimmedKeyword = String(keyword || '').trim();

  if (trimmedKeyword.length < 2) {
    return [];
  }

  try {
    const [rows] = await pool.query(
      `SELECT
         id, name, title, lane, tier, image_url, win_rate
       FROM champions
       WHERE
         COALESCE(is_visible, 1) = 1
         AND (
           name LIKE CONCAT('%', ?, '%')
           OR title LIKE CONCAT('%', ?, '%')
         )
       ORDER BY
         CASE
           WHEN name LIKE CONCAT(?, '%') THEN 0
           ELSE 1
         END,
         name ASC
       LIMIT ?`,
      [trimmedKeyword, trimmedKeyword, trimmedKeyword, Number(limit) || 10],
    );
    return rows;
  } catch (error) {
    logQueryError('searchByName', error);
    throw new Error(`Cannot search champions by name: ${error.message}`);
  }
}

async function getGroupedByTier(lane) {
  try {
    const grouped = { S: [], A: [], B: [], C: [] };
    const params = [];
    let sql = 'SELECT * FROM champions WHERE COALESCE(is_visible, 1) = 1';

    if (lane) {
      sql += ' AND lane = ?';
      params.push(lane);
    }

    sql += ' ORDER BY tier, name';

    const [rows] = await pool.query(sql, params);

    rows.forEach((champion) => {
      if (grouped[champion.tier]) {
        grouped[champion.tier].push(champion);
      }
    });

    return grouped;
  } catch (error) {
    logQueryError('getGroupedByTier', error);
    throw new Error(`Cannot group champions by tier: ${error.message}`);
  }
}

async function getStats() {
  try {
    const [tierRows] = await pool.query(
      'SELECT tier, COUNT(*) AS total FROM champions WHERE COALESCE(is_visible, 1) = 1 GROUP BY tier',
    );
    const [laneRows] = await pool.query(
      'SELECT lane, COUNT(*) AS total FROM champions WHERE COALESCE(is_visible, 1) = 1 GROUP BY lane',
    );

    return {
      tiers: tierRows.reduce((result, row) => {
        result[row.tier] = row.total;
        return result;
      }, { S: 0, A: 0, B: 0, C: 0 }),
      lanes: laneRows.reduce((result, row) => {
        result[row.lane] = row.total;
        return result;
      }, { TOP: 0, JUNGLE: 0, MID: 0, ADC: 0, SUPPORT: 0 }),
    };
  } catch (error) {
    logQueryError('getStats', error);
    throw new Error(`Cannot get champion stats: ${error.message}`);
  }
}

async function getSpotlightByLane(lane) {
  try {
    const params = [];
    const where = lane
      ? 'WHERE COALESCE(is_visible, 1) = 1 AND lane = ?'
      : 'WHERE COALESCE(is_visible, 1) = 1';

    if (lane) {
      params.push(lane);
    }

    const selectFields = `
      id, name, title, lane, tier, image_url, win_rate, pick_rate, ban_rate
    `;

    const [overpowered] = await pool.query(
      `SELECT ${selectFields}
       FROM champions
       ${where}
       ORDER BY
         FIELD(tier, 'S', 'A', 'B', 'C'),
         win_rate DESC,
         pick_rate DESC
       LIMIT 3`,
      params,
    );
    const [lowEloPicks] = await pool.query(
      `SELECT ${selectFields}
       FROM champions
       ${where}
       ORDER BY pick_rate DESC, win_rate DESC
       LIMIT 3`,
      params,
    );
    const [bans] = await pool.query(
      `SELECT ${selectFields}
       FROM champions
       ${where}
       ORDER BY ban_rate DESC, pick_rate DESC
       LIMIT 3`,
      params,
    );

    return {
      overpowered,
      lowEloPicks,
      bans,
    };
  } catch (error) {
    logQueryError('getSpotlightByLane', error);
    throw new Error(`Cannot get champion spotlight: ${error.message}`);
  }
}

module.exports = {
  getAll,
  getById,
  getDetailById,
  getByLane,
  getByTier,
  getBuildByChampionAndLane,
  getRunesByChampionAndLane,
  getSpellsByChampionAndLane,
  getSkillOrderByChampionAndLane,
  getCounters,
  searchByName,
  getGroupedByTier,
  getSpotlightByLane,
  getStats,
  create,
  update,
  updateVisibility,
  deleteById,
};
