import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/kaiadmin/img/logo.png";

interface MenuItem {
  label: string;
  icon: string;
  to: string;
}

const Sidebar: React.FC = () => {
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const menuItems: MenuItem[] =
    user?.userType === "admin"
      ? [
          { label: "Dashboard", icon: "fas fa-home", to: "/admin" },
          { label: "Students", icon: "fas fa-users", to: "/admin" },
        ]
      : [{ label: "Dashboard", icon: "fas fa-home", to: "/student" }];

  return (
    <div className="sidebar" data-background-color="dark">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-header header-background">
          <Link
            to={user?.userType === "admin" ? "/admin" : "/student"}
            className="logo"
          >
            <img src={logo} alt="logo" className="navbar-brand" height={40} />
          </Link>
        </div>
      </div>

      {/* Menu */}
      <div className="sidebar-wrapper scrollbar scrollbar-inner">
        <ul className="nav nav-secondary">
          {menuItems.map((item, idx) => (
            <li key={idx} className="nav-item">
              <Link
                to={item.to}
                className={`d-flex align-items-center gap-2 ${
                  location.pathname === item.to ? "active text-primary" : ""
                }`}
              >
                <i className={item.icon}></i>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
