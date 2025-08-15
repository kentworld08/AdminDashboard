import LoginForm from "@/ui/dashboard/loginform/loginform";
import styles from "@/ui/dashboard/loginform/login.module.css";

const LoginPage = () => {
  return (
    <div className={styles.container}>
      <LoginForm />
    </div>
  );
};

export default LoginPage;
