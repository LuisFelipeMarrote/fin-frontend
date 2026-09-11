import { useState } from "react";
import { NavLink } from "react-router-dom";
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
            <NavLink
              to="/pets"
              onClick={toggleSidebar}
              className={({ isActive }) =>
                isActive ? styles.active : undefined
              }
            >
              Pets
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/form-responses"
              onClick={toggleSidebar}
              className={({ isActive }) =>
                isActive ? styles.active : undefined
              }
            >
              Formulários respondidos
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
