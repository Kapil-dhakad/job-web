const JobCard = ({ job, onDelete }: any) => {
  return (
    <div>
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <button onClick={() => onDelete(job._id)}>Delete</button>
    </div>
  );
};

export default JobCard;
