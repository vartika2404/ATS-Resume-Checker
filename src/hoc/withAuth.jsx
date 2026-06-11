import { Navigate } from "react-router-dom";

const withAuth = (WrappedComponent) => {
  return function AuthComponent(props) {
    const user = localStorage.getItem("user");

    if (!user) {
      return <Navigate to="/login" replace />;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuth;