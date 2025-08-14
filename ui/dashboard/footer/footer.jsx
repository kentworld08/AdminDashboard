import styles from "./footer.module.css";

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();
  return (
    <div className={styles.container}>
      <div className={styles.logo}>Jonathan Dev</div>
      <div className={styles.text}>&copy; {year}. All rights reserved.</div>
    </div>
  );
};

export default Footer;
