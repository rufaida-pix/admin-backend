const express = require('express');
const router = express.Router();
const { getAllUsers, toggleSuspendUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.get('/', protect, admin, getAllUsers);
router.put('/:id/suspend', protect, admin, toggleSuspendUser);

module.exports = router;