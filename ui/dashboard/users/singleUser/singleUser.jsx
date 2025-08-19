import Image from "next/image";
import styles from "./singleUser.module.css";
import FetchUsers from "@/app/lib/data";

const SingleUser = async ({ id }) => {
  const users = await FetchUsers();
  const user = users.find((user) => user.id === id);
  return (
    <>
      <div className={styles.infoContainer}>
        <div className={styles.imgContainer}>
          <Image src={user.img || "/noavatar.png"} alt={user.username} fill />
        </div>
        {user.username}
      </div>
      <div className={styles.formContainer}>
        <form action="" className={styles.form}>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            placeholder="Jonathan.A."
            name="username"
            required
          />
          <label htmlFor="email">Email</label>
          <input
            type="text"
            placeholder="jonathanadebo088@gmail.com"
            name="email"
            required
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            placeholder="**@012**"
            name="password"
            required
          />
          <label htmlFor="phone">Phone</label>
          <input type="text" placeholder="+1234567" name="phone" required />
          <label htmlFor="address">Address</label>
          <input
            type="text"
            placeholder="Lagos Nigeria"
            name="address"
            required
          />
          <label htmlFor="isAdmin">Is Admin</label>
          <select name="isAdmin" id="isAdmin">
            <option value={true}>Yes</option>
            <option value={false}>No</option>
          </select>
          <label htmlFor="isActive">Is Active?</label>
          <select name="isActive" id="isActive">
            <option value={true}>Yes</option>
            <option value={false}>No</option>
          </select>
          <button type="submit" className={styles.button}>
            Update
          </button>
        </form>
      </div>
    </>
  );
};

export default SingleUser;
