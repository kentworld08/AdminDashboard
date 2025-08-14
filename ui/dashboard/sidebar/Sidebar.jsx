import React from "react";
import Styles from "./sidebar.module.css";
import { menuItems } from "@/data/menuItems";
import MenuLink from "./menuLink/menuLink";
import Image from "next/image";

const Sidebar = () => {
  return (
    <div className={Styles.container}>
      <div className={Styles.user}>
        <Image
          className={Styles.avatar}
          src="/noavatar.png"
          width="50"
          height="50"
          alt="user"
        />
        <div className={Styles.userDetail}>
          <span className={Styles.username}>John Doe</span>
          <span className={Styles.userTitle}>Administrator</span>
        </div>
      </div>
      <ul className={Styles.list}>
        {menuItems.map((cat) => (
          <li key={cat.title}>
            <span className={Styles.cat}>{cat.title}</span>
            {cat.list.map((item) => (
              <MenuLink item={item} key={item.title} />
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
