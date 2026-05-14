"use client";

import { useEffect, useState } from "react";
import "./enquiries.css";

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<any[]>([]);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    const res = await fetch("/api/enquiries");
    const data = await res.json();

    if (data.success) {
      setEnquiries(data.data);
    }
  };

  return (
    <div className="enquiries-page">
      <h1>Enquiries</h1>

      <div className="enquiries-table-wrapper">
        <table className="enquiries-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Education</th>
              <th>Country</th>
              <th>Address</th>
              <th>Message</th>
            </tr>
          </thead>

          <tbody>
            {enquiries.map((e) => (
              <tr key={e._id}>
                <td>{e.fullName}</td>
                <td>{e.email}</td>
                <td>{e.phone}</td>
                <td>{e.education}</td>
                <td>{e.country}</td>
                <td>{e.address}</td>
                <td>{e.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}