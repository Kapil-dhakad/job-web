const expree = require('express');
const { protect } = require('../middleware/auth.middleware');
const { createJob, getJobs } = require('../controllers/job.controller');
const router = expree.Router();

router.post('/', protect, createJob);
router.get('/', protect, getJobs);

module.exports = router;