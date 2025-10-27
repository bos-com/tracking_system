const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const ctrl = require('../controllers/trackingController');

router.use(auth);

router.post('/', ctrl.createTrack);
router.get('/', ctrl.getTracks);
router.get('/:id', ctrl.getTrack);
router.put('/:id', ctrl.updateTrack);
router.delete('/:id', ctrl.deleteTrack);

module.exports = router;
