import Dashboard from "@/pages/Dashboard";
import requireAuth from "@/Routes/requireAuth";
import { Login } from "@/pages/login";
import User from "@/pages/User";
import Users from "@/pages/Users";
import UserDetail from "@/pages/User/userDetail";
import Refferals from "@/pages/refferals";
import Websites from "@/pages/websites";

const adminRoutes = [
  {
    path: "/",
    exact: true,
    component: requireAuth(Dashboard),
  },
  {
    path: "/login",
    exact: true,
    component: Login,
  },
  {
    path: "/outcomes",
    exact: true,
    component: requireAuth(Websites),
  },
];

export default adminRoutes;
