const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/habitController');

router.use(auth);

router.get('/', ctrl.list);           // list user's habits
router.post('/', ctrl.create);        // create habit
router.get('/:id', ctrl.get);         // get habit with stats
router.put('/:id', ctrl.update);      // update
router.delete('/:id', ctrl.remove);   // delete
router.get('/:id/stats', ctrl.stats); // custom stats endpoint

module.exports = router;
