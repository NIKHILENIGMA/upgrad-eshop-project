import { Outlet } from 'react-router-dom';

import Navbar from '../components/navbar/Navbar';

const AuthLayout = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
