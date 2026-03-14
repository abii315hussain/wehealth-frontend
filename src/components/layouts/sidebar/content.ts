import home from "@/assets/icons/sidebar/home.svg";
import activeHome from "@/assets/icons/sidebar/activeHome.svg";
import user from "@/assets/icons/sidebar/user.svg";
import activeUser from "@/assets/icons/sidebar/activeUser.svg";
import contact from "@/assets/icons/sidebar/contact.svg";
import activeContact from "@/assets/icons/sidebar/activeContact.svg";
import poll from "@/assets/icons/sidebar/poll.svg";
import activePoll from "@/assets/icons/sidebar/activePoll.svg";

const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "https://admin.referease.co.uk/icons/sidebar/home.svg",
    activeIcon: "https://admin.referease.co.uk/icons/sidebar/activeHome.svg",
    link: "/",
    children: [""],
  },
  // {
  //   id: "users",
  //   label: "Users",
  //   icon: "https://admin.referease.co.uk/icons/sidebar/user.svg",
  //   activeIcon: "https://admin.referease.co.uk/icons/sidebar/activeUser.svg",
  //   link: "/users",
  //   children: [""],
  // },
  // {
  //   id: "apps",
  //   label: "Apps",
  //   icon: "https://admin.referease.co.uk/icons/sidebar/poll.svg",
  //   activeIcon: "https://admin.referease.co.uk/icons/sidebar/activePoll.svg",
  //   link: "/apps",
  //   children: [""],
  // },
  // {
  //   id: "categories",
  //   label: "Categories",
  //   icon: "https://admin.referease.co.uk/icons/sidebar/poll.svg",
  //   activeIcon: "https://admin.referease.co.uk/icons/sidebar/activePoll.svg",
  //   link: "/categories",
  //   children: [""],
  // },
  {
    id: "websites",
    label: "Outcomes",
    icon: "https://admin.referease.co.uk/icons/sidebar/poll.svg",
    activeIcon: "https://admin.referease.co.uk/icons/sidebar/activePoll.svg",
    link: "/outcomes",
    children: [""],
  },
];

export default menuItems;
