import styles from "@/ui/dashboard/products/singleProduct/singleProduct.module.css";
import SingleProduct from "@/ui/dashboard/products/singleProduct/singleProduct";

const SingleProductPage = ({ params }) => {
  const { id } = params;
  return (
    <div className={styles.container}>
      <SingleProduct id={id} />
    </div>
  );
};

export default SingleProductPage;
