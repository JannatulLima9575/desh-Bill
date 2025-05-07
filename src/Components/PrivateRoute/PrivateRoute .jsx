import React, { use } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import { Navigate } from 'react-router';
import Loading from '../../Pages/Loading';

const PrivateRoute  = ({children}) => {
  const { user, loading} = use(AuthContext)
  // console.log(user);

  if(loading) {
    return <Loading/>;
  }
  
  if(user && user?.email) {
    return children;
  }
  return <Navigate to="/auth/login"></Navigate>

  // if-> user thake return children 
  // else-> navigate --> Login
};

export default PrivateRoute ;