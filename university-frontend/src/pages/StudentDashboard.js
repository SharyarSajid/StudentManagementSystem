// export default function StudentDashboard() {
//   return (
//     <div className="card">
//       <h2>Student Dashboard</h2>
//       <p className="helper">We will load your student record here in the next step.</p>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import api from "../api";
import { getUser } from "../auth";

export default function StudentDashboard() {
  const user = getUser();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function load() {
    try {
      setErr("");
      setLoading(true);
      if (!user?.rollNo) {
        setErr("Your profile does not include a roll number.");
        setRecord(null);
        return;
      }
      const res = await api.get(`/students/by-roll/${encodeURIComponent(user.rollNo)}`);
      setRecord(res.data || null);
    } catch {
      setErr("Could not load your record.");
      setRecord(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="card">
      <h2>Student Dashboard</h2>
      {loading && <p className="helper">Loading…</p>}
      {err && <div className="error" style={{ marginBottom: 8 }}>{err}</div>}
      {record && (
        <div style={{ lineHeight: 1.7 }}>
          <div><strong>Name:</strong> {record.name}</div>
          <div><strong>Roll No:</strong> {record.rollNo}</div>
          <div><strong>Class:</strong> {record.class}</div>
          <div><strong>Section:</strong> {record.section}</div>
          <div><strong>Email:</strong> {record.email || "-"}</div>
        </div>
      )}
      <div className="actions" style={{ marginTop: 12 }}>
        {/* <button type="button" onClick={load}>Refresh</button> */}
      </div>
    </div>
  );
}
