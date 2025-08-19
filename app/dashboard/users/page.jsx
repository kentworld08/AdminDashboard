import Search from "@/ui/dashboard/search/search";
import Users from "@/ui/dashboard/users/users";
import styles from "@/ui/dashboard/users/users.module.css";

import Link from "next/link";

const UsersPage = async () => {
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <Search placeholder="Search for a User..." />

        <Link href="/dashboard/users/add">
          <button className={styles.addButton}>Add New</button>
        </Link>
      </div>
      <Users />
    </div>
  );
};

export default UsersPage;
