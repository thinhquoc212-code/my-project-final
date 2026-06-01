const express = require('express');
const controller = require('../buildGuideAdminController');

const router = express.Router({ mergeParams: true });

router.get('/', controller.getBuildGuide);
router.post('/build', controller.saveBuild);
router.post('/runes', controller.saveRunes);
router.post('/spells', controller.saveSpells);
router.post('/skill-order', controller.saveSkillOrder);
router.post('/abilities', controller.saveAbilities);
router.get('/counters', controller.getCounters);
router.post('/counters', controller.addCounter);
router.put('/counters/:counterId', controller.updateCounter);
router.delete('/counters/:counterId', controller.deleteCounter);

module.exports = router;
