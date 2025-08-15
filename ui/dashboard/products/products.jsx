import React from "react";
import Image from "next/image";
import styles from "./products.module.css";
import Link from "next/link";
import Pagination from "../pagination/pagination";

const Products = () => {
  return (
    <>
      <table className={styles.table}>
        <thead className={styles.title}>
          <tr>
            <td>Title</td>
            <td>Description</td>
            <td>Price</td>
            <td>Created At</td>
            <td>Stock</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div className={styles.Product}>
                <Image
                  src="/noproduct.jpg"
                  alt="User Image"
                  width={40}
                  height={40}
                  className={styles.userImage}
                />
                Watch
              </div>
            </td>
            <td>Desc</td>
            <td>$249</td>
            <td>12.05.2021</td>
            <td>42</td>
            <td>
              <div className={styles.buttons}>
                <Link href="/dashboard/products/1">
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
              <div className={styles.Product}>
                <Image
                  src="/noproduct.jpg"
                  alt="User Image"
                  width={40}
                  height={40}
                  className={styles.userImage}
                />
                Iphone
              </div>
            </td>
            <td>Desc</td>
            <td>$999</td>
            <td>13.01.2022</td>
            <td>72</td>
            <td>
              <div className={styles.buttons}>
                <Link href="/dashboard/products/2">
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

export default Products;
