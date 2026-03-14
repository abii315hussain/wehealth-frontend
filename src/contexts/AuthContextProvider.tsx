import { useEffect, useState } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import { getLoggedinUser } from "@/helper/api_helper";

interface ParentCompProps {
  children?: React.ReactNode;
}

export const AuthProvider: React.FC<ParentCompProps> = (props) => {
  const user = localStorage.getItem("berkshire");
  const [isLoggedIn, setIsLoggedIn] = useState(user ? true : false);
  const [loggedInUser, setLoggedInUser] = useState<any>(user);

  useEffect(() => {
    const getUsers = async () => {
      await getLoggedinUser();
    };
    getUsers();
  }, []);

  const login = (data: any) => {
    setIsLoggedIn(true);
    localStorage.setItem(
      "berkshire",
      JSON.stringify({ user: data.user, accessToken: data.accessToken })
    );
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("berkshire");
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, loggedInUser, login, logout }}>
      {props.children}
    </AuthContext.Provider>
  );
};
