import { useAuth0 } from "@auth0/auth0-react";

export const useAuth0Hook = () => {
  const { isAuthenticated, isLoading, user, loginWithRedirect, logout } =
    useAuth0();

  return {
    isAuthenticated,
    isLoading,
    user,
    login: loginWithRedirect,
    logout,
  };
};
