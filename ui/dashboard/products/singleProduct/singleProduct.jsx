import Image from "next/image";
import styles from "./singleProduct.module.css";

const SingleProduct = ({ id }) => {
  return (
    <>
      <div className={styles.infoContainer}>
        <div className={styles.imgContainer}>
          <Image src="/noavatar.png" alt="user image" fill />
        </div>
        Jonathan Adebo
      </div>
      <div className={styles.formContainer}>
        <form action="" className={styles.form}>
          <label htmlFor="title">Title</label>
          <input type="text" placeholder="item" name="title" />
          <label htmlFor="price">Price</label>
          <input type="text" placeholder="$200" name="email" />
          <label htmlFor="stock">Stock</label>
          <input type="text" placeholder="14" name="stock" />
          <label htmlFor="color">Color</label>
          <input type="text" placeholder="red" name="color" />
          <label htmlFor="size">Size</label>
          <input type="text" placeholder="16" name="size" />
          <label htmlFor="cat">Category</label>
          <select name="cat" id="cat">
            <option value="kitchen">Kitchen</option>
            <option value="computers">Computers</option>
          </select>
          <label htmlFor="description">Description</label>
          <textarea
            type="text"
            placeholder="description"
            name="desc"
            rows={16}
            id="desc"
          />
          <button type="submit" className={styles.button}>
            Update
          </button>
        </form>
      </div>
    </>
  );
};

export default SingleProduct;
