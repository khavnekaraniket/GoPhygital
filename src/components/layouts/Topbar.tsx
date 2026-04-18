import React, { useState } from "react";

import logo from "../../assets/kaiadmin/img/logoproduct.svg";
import profileImg from "../../assets/kaiadmin/img/profile.jpg";
import { useNavigate } from "react-router-dom";

const Topbar: React.FC = () => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const handleLogout = () => {
    // 🔐 Clear auth data
    localStorage.clear(); // future JWT
    sessionStorage.clear(); // optional

    // Close menu
    setShowUserMenu(false);

    // Redirect to login
    navigate("/login");
  };

  return (
    <div className="main-header">
      {/* Logo Header */}
      <div className="main-header-logo">
        <div className="logo-header" data-background-color="dark">
          <a href="/" className="logo">
            <img
              src={logo}
              alt="navbar brand"
              className="navbar-brand"
              height={40}
            />
          </a>

          <div className="nav-toggle">
            <button className="btn btn-toggle toggle-sidebar">
              <i className="fas fa-bars" />
            </button>
            <button className="btn btn-toggle sidenav-toggler">
              <i className="fas fa-ellipsis-v" />
            </button>
          </div>

          <button className="topbar-toggler more">
            <i className="fas fa-ellipsis-h" />
          </button>
        </div>
      </div>

      {/* Navbar Header */}
      <nav className="navbar navbar-header navbar-header-transparent navbar-expand-lg border-bottom">
        <div className="container-fluid">
          {/* Search (Desktop) */}
          <nav className="navbar-header-left navbar-form nav-search p-0 d-none d-lg-flex">
            <div className="input-group bn-search-bar">
              <div className="input-group-prepend">
                <button className="btn btn-search pe-1">
                  <i className="fas fa-search" />
                </button>
              </div>
              <input
                type="text"
                placeholder="Search ..."
                className="form-control"
              />
            </div>
          </nav>

          {/* Right Side Icons */}
          <ul className="navbar-nav topbar-nav ms-md-auto align-items-center">
            {/* Search (Mobile) */}
            <li className="nav-item topbar-icon d-flex d-lg-none">
              <a className="nav-link">
                <i className="fas fa-search" />
              </a>
            </li>

            {/* Messages */}
            <li className="nav-item topbar-icon">
              <a className="nav-link">
                <i className="fas fa-envelope" />
              </a>
            </li>

            {/* Notifications */}
            <li className="nav-item topbar-icon position-relative">
              <a className="nav-link">
                <i className="fas fa-bell" />
                <span className="notification">4</span>
              </a>
            </li>

            {/* Recent Activity */}
            <li className="nav-item">
              <a className="nav-link">
                <i className="fas fa-clock" />
              </a>
            </li>

            {/* User Profile */}
            <li className="nav-item dropdown">
              <div
                className="nav-link d-flex align-items-center cursor-pointer"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <img
                  src={profileImg}
                  alt="profile"
                  className="rounded-circle border border-primary"
                  style={{ width: 35, height: 35 }}
                />
              </div>

              {showUserMenu && (
                <div className="dropdown-menu dropdown-user show animated fadeIn">
                  <div className="dropdown-user-scroll">
                    <div className="user-box">
                      <div className="avatar-lg">
                        <img
                          src={profileImg}
                          className="avatar-img rounded"
                          alt="profile"
                        />
                      </div>
                      <div className="u-text">
                        <h4>{user?.userName}</h4>
                        <p className="text-muted">{user?.userType}</p>
                      </div>
                    </div>

                    <div className="dropdown-divider" />
                    <button className="dropdown-item">
                      <i className="fas fa-user me-2" />
                      My Profile
                    </button>

                    <button className="dropdown-item">
                      <i className="fas fa-users-cog me-2" />
                      User Management
                    </button>

                    <div className="dropdown-divider" />
                    <button
                      className="dropdown-item text-danger"
                      onClick={handleLogout}
                    >
                      <i className="fas fa-sign-out-alt me-2" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Topbar;
