import React from "react";
import Image from "next/image";
import styles from "./users.module.css";
import Link from "next/link";
import Pagination from "../pagination/pagination";

const Users = () => {
  return (
    <>
      <table className={styles.table}>
        <thead className={styles.title}>
          <tr>
            <td>Name</td>
            <td>Email</td>
            <td>Created At</td>
            <td>Role</td>
            <td>Status</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div className={styles.user}>
                <Image
                  src="/noavatar.png"
                  alt="User Image"
                  width={40}
                  height={40}
                  className={styles.userImage}
                />
                Jonathan Adebo
              </div>
            </td>
            <td>Jonathanadebo088@gmail.com</td>
            <td>13.01.2025</td>
            <td>Admin</td>
            <td>Active</td>
            <td>
              <div className={styles.buttons}>
                <Link href="/">
                  <button className={`${styles.button} ${styles.view}`}>
                    View
                  </button>
                </Link>
                <button className={`${styles.button} ${styles.delete}`}>
                  Delete
                </button>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div className={styles.user}>
                <Image
                  src="/noavatar.png"
                  alt="User Image"
                  width={40}
                  height={40}
                  className={styles.userImage}
                />
                Rose Adebo
              </div>
            </td>
            <td>Roseadebo@gmail.com</td>
            <td>13.01.2025</td>
            <td>User</td>
            <td>Active</td>
            <td>
              <div className={styles.buttons}>
                <Link href={`/dashboard/users/id`}>
                  <button className={`${styles.button} ${styles.view}`}>
                    View
                  </button>
                </Link>
                <button className={`${styles.button} ${styles.delete}`}>
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <Pagination />
    </>
  );
};

export default Users;
