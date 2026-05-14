"use client";

import { useEffect, useState } from "react";
import "./contacts.css";

export default function ContactPageAdmin() {
  const [contacts, setContacts] = useState<any[]>([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const res = await fetch("/api/contact");
    const data = await res.json();

    if (data.success) {
      setContacts(data.data);
    }
  };

  return (
    <div className="contacts-page">
      <h1>Contact Messages</h1>

      <div className="contacts-table-wrapper">
        <table className="contacts-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Country</th>
              <th>Message</th>
              <th>Source</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {contacts.map((c) => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.country || "-"}</td>
                <td>{c.message}</td>
                <td>{c.source || "-"}</td>
                <td>
                  {new Date(c.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}