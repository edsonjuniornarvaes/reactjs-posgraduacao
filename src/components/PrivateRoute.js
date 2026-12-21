import React from 'react';
import { Navigate } from 'react-router-dom';

import fakeAuth from '../helpers/fake-auth';

const PrivateRoute = ({ children }) => {
  return fakeAuth.getAuthenticated() ? children : <Navigate to="/" replace />;
};

export default PrivateRoute;
