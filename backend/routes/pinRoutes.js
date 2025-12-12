const express = require('express');
const router = express.Router();
const {
  getPins,
  getPin,
  createPin,
  updatePin,
  deletePin
} = require('../controllers/pinController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getPins)
  .post(protect, createPin);

router.route('/:id')
  .get(getPin)
  .put(protect, updatePin)
  .delete(protect, deletePin);

module.exports = router;
