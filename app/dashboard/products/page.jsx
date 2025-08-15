import Products from "@/ui/dashboard/products/products";
import Search from "@/ui/dashboard/search/search";
import styles from "@/ui/dashboard/products/products.module.css";

import Link from "next/link";

const ProductsPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <Search placeholder="Search for products" />

        <Link href="/dashboard/products/add">
          <button className={styles.addButton}>Add New</button>
        </Link>
      </div>
      <Products />
    </div>
  );
};

export default ProductsPage;
