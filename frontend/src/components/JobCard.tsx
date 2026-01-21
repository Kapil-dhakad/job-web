import { useParams, useNavigate } from "react-router-dom";


const JobCard = ({ job, onDelete }: any) => {
  const navigate = useNavigate();

  return (
    <div>
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <button onClick={() => navigate(`/edit-job/${job._id}`)}>Edit</button>
      <button onClick={() => onDelete(job._id)}>Delete</button>
    </div>
  );
};

export default JobCard;
