import SingleUser from "@/ui/dashboard/users/singleUser/singleUser";
import styles from "@/ui/dashboard/users/singleUser/singleUser.module.css";

const SingleUserPage = ({ params }) => {
  const { id } = params;
  return (
    <div className={styles.container}>
      <SingleUser id={id} />
    </div>
  );
};

export default SingleUserPage;
