import styles from "./login.module.css";

const LoginForm = () => {
  return (
    <form action="" className={styles.form}>
      <h1>Login</h1>
      <input type="text" placeholder="username" />
      <input type="password" placeholder="password" />
      <button type="button" className={styles.button}>
        Login
      </button>
    </form>
  );
};

export default LoginForm;
