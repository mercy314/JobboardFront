import { Outlet } from "react-router-dom";
import DeveloperSidebar from "../components/DeveloperSidebar";

const DeveloperLayout = () => {
  return (
    <div className="flex">
      <DeveloperSidebar />

      <main className="ml-64 flex-1 bg-gray-100 min-h-screen p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default DeveloperLayout;