import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Sidebar.module.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Sidebar toggle button */}
      <button className={styles["sidebar-toggle"]} onClick={toggleSidebar}>
        ☰
      </button>

      {/* Sidebar container */}
      <div className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div className={styles["sidebar-header"]}>Menu</div>
        <ul className={styles["sidebar-links"]}>
          <li>
            <Link to="/pets" onClick={toggleSidebar}>
              Pets
            </Link>
          </li>
          <li>
            <Link to="/form-responses" onClick={toggleSidebar}>
              Formulários respondidos
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
