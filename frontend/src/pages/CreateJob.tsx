import React, { useState } from 'react'
import { createJob } from '../services/jobApi';

const CreateJob = () => {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

   const submit = async (e: any) => {
    e.preventDefault();
    await createJob({ title, company });
    alert("Job Created");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <input placeholder="Company" onChange={e => setCompany(e.target.value)} />
      <button>Add Job</button>
    </form>
  )
}

export default CreateJob
