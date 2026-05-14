"use client";

import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FaUserCircle,
  FaKey,
  FaSignOutAlt,
  FaChevronRight,
} from "react-icons/fa";
import "./admin.css"; 

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const logout = () => {
    Cookies.remove("acadivus_admin");
    router.push("/admin/login");
  };

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <img src="/images/admin_logo.png" alt="logo" />
        </div>

        <nav className="sidebar-nav">
          <button onClick={() => router.push("/admin/dashboard")}>
            Dashboard <FaChevronRight />
          </button>

          <button onClick={() => router.push("/admin/universities")}>
            Add University <FaChevronRight />
          </button>

          <button onClick={() => router.push("/admin/universities/view")}>
            Manage University <FaChevronRight />
          </button>

          <button onClick={() => router.push("/admin/blogs")}>
            Add Blog <FaChevronRight />
          </button>
             <button onClick={() => router.push("/admin/blogs/view")}>
            Manage Blog <FaChevronRight />
          </button>

          <button onClick={() => router.push("/admin/enquiries")}>
            Enquiries <FaChevronRight />
          </button>

          <button onClick={() => router.push("/admin/contact")}>
            Contact <FaChevronRight />
          </button>

          <button onClick={() => router.push("/admin/seo")}>
            SEO Settings <FaChevronRight />
          </button>
        </nav>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      {/* MAIN AREA */}
      <div className="admin-main">

        {/* TOPBAR */}
        <header className="admin-topbar">
          <h2>Acadivus Admin</h2>

          <div className="profile-wrapper">
            <div className="avatar" onClick={() => setOpen(!open)}>
              <FaUserCircle size={28} />
            </div>

            {open && (
              <div className="dropdown">
                <button onClick={() => router.push("/admin/change-password")}>
                  <FaKey /> Change Password
                </button>

                <button onClick={logout}>
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="admin-content">{children}</main>

      </div>
    </div>
  );
}