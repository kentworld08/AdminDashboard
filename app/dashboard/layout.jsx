import Navbar from "@/ui/dashboard/navbar/Navbar";
import Sidebar from "@/ui/dashboard/sidebar/Sidebar";
import Styles from "@/ui/dashboard/dashboard.module.css";

export default function Layout({ children }) {
  return (
    <div className={Styles.container}>
      <div className={Styles.menu}>
        <Sidebar />
      </div>
      <div className={Styles.content}>
        <Navbar />
        {children}
      </div>
    </div>
  );
}
