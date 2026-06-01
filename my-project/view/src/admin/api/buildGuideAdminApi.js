import adminAxios from './adminAxios';

const base = (championId) => `/champions/${championId}/build-guide`;

export function getBuildGuide(championId, lane = 'ADC') {
  return adminAxios.get(base(championId), { params: { lane } });
}

export function saveBuild(championId, data) {
  return adminAxios.post(`${base(championId)}/build`, data);
}

export function saveRunes(championId, data) {
  return adminAxios.post(`${base(championId)}/runes`, data);
}

export function saveSpells(championId, data) {
  return adminAxios.post(`${base(championId)}/spells`, data);
}

export function saveSkillOrder(championId, data) {
  return adminAxios.post(`${base(championId)}/skill-order`, data);
}

export function saveAbilities(championId, data) {
  return adminAxios.post(`${base(championId)}/abilities`, data);
}

export function getCounters(championId) {
  return adminAxios.get(`${base(championId)}/counters`);
}

export function addCounter(championId, data) {
  return adminAxios.post(`${base(championId)}/counters`, data);
}

export function deleteCounter(championId, counterId) {
  return adminAxios.delete(`${base(championId)}/counters/${counterId}`);
}

export function updateCounter(championId, counterId, data) {
  return adminAxios.put(`${base(championId)}/counters/${counterId}`, data);
}

export default {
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
