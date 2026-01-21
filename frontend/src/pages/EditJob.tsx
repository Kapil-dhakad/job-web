import React, { useEffect, useState } from 'react'
import { getJobs, updateJob } from '../services/jobApi';
import { useNavigate, useParams } from 'react-router';

const EditJob = () => {
      const { id } = useParams();
      const navigate = useNavigate();

     const [title, setTitle] = useState("");
     const [company, setCompany] = useState("");

      useEffect(() => {
    getJobs().then(res => {
      const job = res.data.find((j: any) => j._id === id);
      if (job) {
        setTitle(job.title);
        setCompany(job.company);
      }
    });
  }, [id]);

  const submit = async (e: any) => {
    e.preventDefault();
    await updateJob(id!, { title, company });
    navigate("/jobs");
  };



  return (
     <form onSubmit={submit}>
      <h2>Edit Job</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <input value={company} onChange={e => setCompany(e.target.value)} />
      <button>Update</button>
    </form>
  )
}

export default EditJob
