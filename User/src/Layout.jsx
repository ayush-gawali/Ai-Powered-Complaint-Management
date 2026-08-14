import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

const Layout = () => {
    return (
        <main className="min-h-screen bg-[#f6f9fe] text-[#15213d]">
            {/* SideBar */}
            <Sidebar />

            <div className="lg:pl-56">
                <Navbar />
                <Outlet />
            </div>
        </main>
    );
};

export default Layout;