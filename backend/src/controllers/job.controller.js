const job = require('../models/job.model');

const createJob = async (req, res) => {
    try {
        const newJob = await job.create({
            ...req.body,
            user: req.user
        });
        res.status(201).json({ message: 'Job created successfully', job: newJob })
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
const getJobs = async (req, res) => {
    try {
        const jobs = await job.find({ user: req.user });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createJob, getJobs };