import { useEffect } from 'react';
import { checkAuth } from '../services/auth';

const Dashboard = () => {

  useEffect(() => {
    const verifyUser = async () => {
      try {
        await checkAuth();
      } catch {
        window.location.href = '/';
      }
    };

    verifyUser();
  }, []);

  return <h2>Dashboard - Logged In</h2>;
};

export default Dashboard;
