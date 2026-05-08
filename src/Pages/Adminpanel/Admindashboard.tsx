import { Briefcase, FileText, LayoutDashboard, LogOut, Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import "../../Components/Styles/Adminpanel/Admindashboard.scss"

const Admindashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        {icon: LayoutDashboard, label: "Dashboard", path: "/adminpanel/dashboard"},
        {icon: Briefcase, label: "Service", path: "/adminpanel/adminservice"},
        {icon: FileText, label: "Blog", path: "/adminpanel/adminblog"},
        {icon: Mail, label: "Contact", path: "/adminpanel/admincontact"},
    ]
     
    const getPageTitle = () => {
    const currentItem = menuItems.find(
      (item) => item.path === location.pathname
    );
    return currentItem ? currentItem.label : "Admin";
    };

    const handlelogout = () => {
        localStorage.removeItem("token");
        navigate("/adminlogin")
    }
    return (
        <>
        <section className="admindashboard-layout">
            <aside className={`admindashboard-sidebar ${
                sidebarOpen ? "admindashboard-sidebar--open" : "admindashboard-sidebar--collapsed"
            }`}>
                <div className="admindashboard-sidebar__header">
                    {sidebarOpen && (
                    <div>
                        <h2>VG Nair</h2>
                        <p>Admin Panel</p>
                    </div>
                    )}
                    <button
                    className="admindashboard-sidebar-btn"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        {sidebarOpen ? <X /> : <Menu />}
                    </button>
                </div>

                <nav className="admindashboard-sidebar-menu">
                    {menuItems.map((item) => {
                        const isActive = 
                        item.path === ""
                        ? location.pathname === "/adminpanel"
                        : location.pathname.endsWith(item.path)

                        return (
                            <Link 
                            key={item.path || "dashboard"}
                            to={item.path}
                            className={`admindashboard-sidebar__link ${
                                isActive ? "admindashboard-sidebar__link--active" : ""
                            }`}
                            >
                                <item.icon />
                                {sidebarOpen && <span>{item.label}</span>}
                            </Link>
                        )
                    })}
                </nav>
                <div className="admindashboard-sidebar__footer">
                    <button
                    onClick={handlelogout}
                    className="admindashboard-sidebar__logout"
                    >
                        <LogOut />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {sidebarOpen && (
                <div
                className="admindashboard-overlay"
                onClick={() => setSidebarOpen(false)}
                />
            )}

            <div className="adminhome-mobile-btn">
                <button
                className="mobile-menu-btn"
                onClick={() => setSidebarOpen(true)}
                >
                    <Menu />
                </button>
            </div>

            <div className={`admindashboard-main ${
                sidebarOpen ? "admindashboard-main--expanded" : "admindashboard-main--collapsed"
            }`}>
                <header className="admin-topbar">
                    <h1 className="admin-topbar__title">{getPageTitle()}</h1>
                </header>

                <main className="admindashboard-content">
                    <Outlet />
                </main>
            </div>
        </section>
        </>
    )
}

export default Admindashboard;