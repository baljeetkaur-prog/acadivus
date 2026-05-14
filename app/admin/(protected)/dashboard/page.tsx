"use client";

import { useEffect, useState } from "react";
import "./dashboard.css";

export default function Dashboard() {
  const [stats, setStats] = useState({
    contacts: 0,
    enquiries: 0,
    universities: 0,
    blogs: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const [
        contactsRes,
        enquiriesRes,
        universitiesRes,
        blogsRes,
      ] = await Promise.all([
        fetch("/api/contact"),
        fetch("/api/enquiries"),
        fetch("/api/universities"),
        fetch("/api/blogs"),
      ]);

      const contactsData = await contactsRes.json();
      const enquiriesData = await enquiriesRes.json();
      const universitiesData = await universitiesRes.json();
      const blogsData = await blogsRes.json();

      setStats({
        contacts: contactsData?.data?.length || 0,
        enquiries: enquiriesData?.data?.length || 0,
        universities: universitiesData?.data?.length || 0,
        blogs: blogsData?.data?.length || 0,
      });
    } catch (error) {
      console.error("Dashboard stats error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-page">
      <h1>Dashboard Overview</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Contact Queries</h3>

          <p>
            {loading ? "..." : stats.contacts}
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Enquiries</h3>

          <p>
            {loading ? "..." : stats.enquiries}
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Universities</h3>

          <p>
            {loading ? "..." : stats.universities}
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Blogs</h3>

          <p>
            {loading ? "..." : stats.blogs}
          </p>
        </div>
      </div>
    </div>
  );
}