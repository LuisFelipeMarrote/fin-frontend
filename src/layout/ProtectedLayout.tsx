import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";

const ProtectedLayout = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedLayout;
