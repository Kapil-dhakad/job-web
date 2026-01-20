import React, { useEffect, useState } from 'react'
import { deleteJob, getJobs } from '../services/jobApi';
import JobCard from '../components/JobCard';

const Jobs = () => {
  const [jobs, setJobs] = useState<any[]>([])

  const loadJobs = async () => {
    const res = await getJobs()
    setJobs(res.data)
  }

  useEffect(() => {
    loadJobs()
  }, [])

  const handleDelete = async (id: string) => {
    await deleteJob(id)
    loadJobs()
  }
  return (
    <>
    <h2>Jobs Dashboard</h2>
    {jobs.map((job: any) => (
        <JobCard key={job._id} job={job} onDelete={handleDelete} />
      ))}
    </>
  )
}

export default Jobs
