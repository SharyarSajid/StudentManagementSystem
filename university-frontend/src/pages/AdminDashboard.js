


// import { useEffect, useState } from "react";
// import api from "../api";

// export default function AdminDashboard() {

//   //
//   const [list, setList] = useState([]);
//   const [q, setQ] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [serverError, setServerError] = useState("");

//   const [editing, setEditing] = useState(null);
//   const [editErr, setEditErr] = useState({});

//   const [newSt, setNewSt] = useState({ name: "", rollNo: "", class: "", section: "", email: "" });
//   const [newErr, setNewErr] = useState({});

//   async function loadAll() {
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get("/students");
//       setList(res.data || []);
//     } catch {
//       setServerError("Failed to load students.");
//     } finally {
//       setLoading(false);
//     }
//   }
//   useEffect(() => { loadAll(); }, []);

//   async function searchByRoll() {
//     if (!q.trim()) return loadAll();
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get(`/students/by-roll/${encodeURIComponent(q.trim())}`);
//       setList(res.data ? [res.data] : []);
//     } catch {
//       setList([]);
//       setServerError("No student found for this roll number.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   function startEdit(st) { setEditing({ ...st }); setEditErr({}); }
//   function cancelEdit() { setEditing(null); setEditErr({}); }

//   function validateEdit(f) {
//     const e = {};
//     if (!f.name?.trim()) e.name = "Required.";
//     if (!f.class?.trim()) e.class = "Required.";
//     if (!f.section?.trim()) e.section = "Required.";
//     if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Invalid email.";
//     return e;
//   }

//   async function saveEdit() {
//     const errs = validateEdit(editing);
//     setEditErr(errs);
//     if (Object.keys(errs).length) return;
//     try {
//       await api.put(`/students/${editing.id}`, {
//         name: editing.name.trim(),
//         class: editing.class.trim(),
//         section: editing.section.trim(),
//         email: editing.email?.trim() || null,
//       });
//       await loadAll();
//       setEditing(null);
//     } catch {
//       setServerError("Failed to save changes.");
//     }
//   }

//   function validateNew(f) {
//     const e = {};
//     if (!f.name?.trim()) e.name = "Required.";
//     if (!f.rollNo?.trim()) e.rollNo = "Required.";
//     if (!f.class?.trim()) e.class = "Required.";
//     if (!f.section?.trim()) e.section = "Required.";
//     if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Invalid email.";
//     return e;
//   }


//   async function createStudent() {
//     const errs = validateNew(newSt);
//     setNewErr(errs);
//     if (Object.keys(errs).length) return;
//     try {
//       await api.post("/students", {
//         name: newSt.name.trim(),
//         rollNo: newSt.rollNo.trim(),
//         class: newSt.class.trim(),
//         section: newSt.section.trim(),
//         email: newSt.email.trim() || null,
//       });
//       setNewSt({ name: "", rollNo: "", class: "", section: "", email: "" });
//       await loadAll();
//     } catch (err) {
//       const msg = err?.response?.data?.message || "Failed to create student.";
//       setServerError(msg);
//       if (/roll number.*exists/i.test(msg)) setNewErr((e) => ({ ...e, rollNo: msg }));
//     }
//   }

//   async function remove(id) {
//     if (!window.confirm("Delete this student?")) return;
//     try {
//       await api.delete(`/students/${id}`);
//       setList((arr) => arr.filter((x) => x.id !== id));
//     } catch {
//       setServerError("Failed to delete.");
//     }
//   }

//   const th = { textAlign: "left", padding: "10px 8px" };
//   const td = { padding: "10px 8px" };

//   return (
//     <div className="card">
//       <h2>Admin Dashboard</h2>

//       <div className="form" style={{ marginBottom: 16 }}>
//         <div className="row">
//           <label>Search by Roll No</label>
//           <div style={{ display: "flex", gap: 8 }}>
//             <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g., CS-001" />
//             <button onClick={searchByRoll}>Search</button>
//             <button onClick={loadAll} type="button">Reset</button>
//           </div>
//         </div>
//       </div>

//       <div className="card" style={{ marginBottom: 16 }}>
//         <h3>Add Student</h3>
//         <div className="form">
//           <div className="row">
//             <label>Name</label>
//             <input value={newSt.name} onChange={(e) => setNewSt({ ...newSt, name: e.target.value })} />
//             {newErr.name && <div className="error">{newErr.name}</div>}
//           </div>
//           <div className="inline">
//             <div className="row">
//               <label>Roll No</label>
//               <input value={newSt.rollNo} onChange={(e) => setNewSt({ ...newSt, rollNo: e.target.value })} />
//               {newErr.rollNo && <div className="error">{newErr.rollNo}</div>}
//             </div>
//             <div className="row">
//               <label>Class</label>
//               <input value={newSt.class} onChange={(e) => setNewSt({ ...newSt, class: e.target.value })} />
//               {newErr.class && <div className="error">{newErr.class}</div>}
//             </div>
//             <div className="row">
//               <label>Section</label>
//               <input value={newSt.section} onChange={(e) => setNewSt({ ...newSt, section: e.target.value })} />
//               {newErr.section && <div className="error">{newErr.section}</div>}
//             </div>
//           </div>
//           <div className="row">
//             <label>Email</label>
//             <input value={newSt.email} onChange={(e) => setNewSt({ ...newSt, email: e.target.value })} />
//             {newErr.email && <div className="error">{newErr.email}</div>}
//           </div>
//           <div className="actions">
//             <button type="button" onClick={createStudent}>Create</button>
//           </div>
//         </div>
//       </div>

//       {serverError && <div className="error" style={{ marginBottom: 12 }}>{serverError}</div>}
//       {loading && <p className="helper">Loading…</p>}
//       {!loading && list.length === 0 && <p className="helper">No records.</p>}

//       {list.length > 0 && (
//         <div style={{ overflowX: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={th}>#</th>
//                 <th style={th}>Roll No</th>
//                 <th style={th}>Name</th>
//                 <th style={th}>Class</th>
//                 <th style={th}>Section</th>
//                 <th style={th}>Email</th>
//                 <th style={th}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {list.map((s, i) => (
//                 <tr key={s.id} style={{ borderTop: "1px solid var(--border)" }}>
//                   <td style={td}>{i + 1}</td>
//                   <td style={td}>{s.rollNo}</td>
//                   <td style={td}>{s.name}</td>
//                   <td style={td}>{s.class}</td>
//                   <td style={td}>{s.section}</td>
//                   <td style={td}>{s.email || "-"}</td>
//                   <td style={td}>
//                     <button onClick={() => startEdit(s)}>Edit</button>
//                     <button onClick={() => remove(s.id)} style={{ marginLeft: 8, background: "var(--danger)", color: "white" }}>Delete</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {editing && (
//         <div className="card" style={{ marginTop: 16 }}>
//           <h3>Edit Student</h3>
//           <div className="form">
//             <div className="row">
//               <label>Name</label>
//               <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
//               {editErr.name && <div className="error">{editErr.name}</div>}
//             </div>
//             <div className="row">
//               <label>Class</label>
//               <input value={editing.class} onChange={(e) => setEditing({ ...editing, class: e.target.value })} />
//               {editErr.class && <div className="error">{editErr.class}</div>}
//             </div>
//             <div className="row">
//               <label>Section</label>
//               <input value={editing.section} onChange={(e) => setEditing({ ...editing, section: e.target.value })} />
//               {editErr.section && <div className="error">{editErr.section}</div>}
//             </div>
//             <div className="row">
//               <label>Email</label>
//               <input value={editing.email || ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
//               {editErr.email && <div className="error">{editErr.email}</div>}
//             </div>

//             <div className="actions">
//               <button onClick={saveEdit}>Save</button>
//               <button type="button" onClick={cancelEdit}>Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }







// import { useEffect, useState } from "react";
// import api from "../api";

// export default function AdminDashboard() {
//   const [list, setList] = useState([]);
//   const [q, setQ] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [serverError, setServerError] = useState("");

//   const [editing, setEditing] = useState(null);
//   const [editErr, setEditErr] = useState({});

//   async function loadAll() {
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get("/students");
//       setList(res.data || []);
//     } catch {
//       setServerError("Failed to load students.");
//     } finally {
//       setLoading(false);
//     }
//   }
//   useEffect(() => { loadAll(); }, []);

//   async function searchByRoll() {
//     if (!q.trim()) return loadAll();
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get(`/students/by-roll/${encodeURIComponent(q.trim())}`);
//       setList(res.data ? [res.data] : []);
//     } catch {
//       setList([]);
//       setServerError("No student found for this roll number.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   function startEdit(st) { setEditing({ ...st }); setEditErr({}); }
//   function cancelEdit() { setEditing(null); setEditErr({}); }

//   function validateEdit(f) {
//     const e = {};
//     if (!f.name?.trim()) e.name = "Required.";
//     if (!f.class?.trim()) e.class = "Required.";
//     if (!f.section?.trim()) e.section = "Required.";
//     if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Invalid email.";
//     return e;
//   }

//   async function saveEdit() {
//     const errs = validateEdit(editing);
//     setEditErr(errs);
//     if (Object.keys(errs).length) return;
//     try {
//       await api.put(`/students/${editing.id}`, {
//         name: editing.name.trim(),
//         class: editing.class.trim(),
//         section: editing.section.trim(),
//         email: editing.email?.trim() || null,
//       });
//       await loadAll();
//       setEditing(null);
//     } catch {
//       setServerError("Failed to save changes.");
//     }
//   }

//   async function remove(id) {
//     if (!window.confirm("Delete this student?")) return;
//     try {
//       await api.delete(`/students/${id}`);
//       setList((arr) => arr.filter((x) => x.id !== id));
//     } catch {
//       setServerError("Failed to delete.");
//     }
//   }

//   const th = { textAlign: "left", padding: "10px 8px" };
//   const td = { padding: "10px 8px" };

//   return (
//     <div className="card">
//       <h2>Admin Dashboard</h2>

//       <div className="form" style={{ marginBottom: 16 }}>
//         <div className="row">
//           <label>Search by Roll No</label>
//           <div style={{ display: "flex", gap: 8 }}>
//             <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g., CS-001" />
//             <button onClick={searchByRoll}>Search</button>
//             <button onClick={loadAll} type="button">Reset</button>
//           </div>
//         </div>
//       </div>

//       {serverError && <div className="error" style={{ marginBottom: 12 }}>{serverError}</div>}
//       {loading && <p className="helper">Loading…</p>}
//       {!loading && list.length === 0 && <p className="helper">No records.</p>}

//       {list.length > 0 && (
//         <div style={{ overflowX: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={th}>#</th>
//                 <th style={th}>Roll No</th>
//                 <th style={th}>Name</th>
//                 <th style={th}>Class</th>
//                 <th style={th}>Section</th>
//                 <th style={th}>Email</th>
//                 <th style={th}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {list.map((s, i) => (
//                 <tr key={s.id} style={{ borderTop: "1px solid var(--border)" }}>
//                   <td style={td}>{i + 1}</td>
//                   <td style={td}>{s.rollNo}</td>
//                   <td style={td}>{s.name}</td>
//                   <td style={td}>{s.class}</td>
//                   <td style={td}>{s.section}</td>
//                   <td style={td}>{s.email || "-"}</td>
//                   <td style={td}>
//                     <button onClick={() => startEdit(s)}>Edit</button>
//                     <button
//                       onClick={() => remove(s.id)}
//                       style={{ marginLeft: 8, background: "var(--danger)", color: "white" }}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {editing && (
//         <div className="card" style={{ marginTop: 16 }}>
//           <h3>Edit Student</h3>
//           <div className="form">
//             <div className="row">
//               <label>Name</label>
//               <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
//               {editErr.name && <div className="error">{editErr.name}</div>}
//             </div>
//             <div className="row">
//               <label>Class</label>
//               <input value={editing.class} onChange={(e) => setEditing({ ...editing, class: e.target.value })} />
//               {editErr.class && <div className="error">{editErr.class}</div>}
//             </div>
//             <div className="row">
//               <label>Section</label>
//               <input value={editing.section} onChange={(e) => setEditing({ ...editing, section: e.target.value })} />
//               {editErr.section && <div className="error">{editErr.section}</div>}
//             </div>
//             <div className="row">
//               <label>Email</label>
//               <input value={editing.email || ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
//               {editErr.email && <div className="error">{editErr.email}</div>}
//             </div>

//             <div className="actions">
//               <button onClick={saveEdit}>Save</button>
//               <button type="button" onClick={cancelEdit}>Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }










// import { useEffect, useMemo, useState } from "react";
// import api from "../api";

// export default function AdminDashboard() {
//   const [list, setList] = useState([]);
//   const [q, setQ] = useState("");

//   const [page, setPage] = useState(1);
//   const [pageSize] = useState(10);
//   const [total, setTotal] = useState(0);

//   const [loading, setLoading] = useState(false);
//   const [serverError, setServerError] = useState("");

//   const [editing, setEditing] = useState(null);
//   const [editErr, setEditErr] = useState({});

//   // Alphabet for pagination
//   const alphabet = useMemo(() => {
//     return Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
//   }, []);

//   const totalPages = useMemo(
//     () => Math.max(1, Math.ceil(total / pageSize)),
//     [total, pageSize]
//   );

//   async function loadAll(p = page) {
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get(`/students?page=${p}&pageSize=${pageSize}`);
//       const items = res.data?.items ?? res.data ?? [];
//       const t = res.data?.total ?? items.length;
//       setList(items);
//       setTotal(t);
//     } catch {
//       setServerError("Failed to load students.");
//       setList([]);
//       setTotal(0);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => { 
//     if (!q.trim()) {
//       loadAll(page); 
//     }
//   }, [page]);

//   async function searchByRoll() {
//     if (!q.trim()) {
//       setPage(1);
//       return loadAll(1);
//     }
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get(`/students/by-roll/${encodeURIComponent(q.trim())}`);
//       setList(res.data ? [res.data] : []);
//       setTotal(res.data ? 1 : 0);
//     } catch {
//       setList([]);
//       setTotal(0);
//       setServerError("No student found for this roll number.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   // New function for alphabetical pagination
//   async function loadByLetter(letter) {
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get(`/students/by-letter/${letter}`);
//       // Assuming backend returns { items: [], total: number }
//       const items = res.data?.items ?? res.data ?? [];
//       setList(items);
//       setTotal(items.length);
//     } catch {
//       setServerError(`Failed to load students starting with ${letter}.`);
//       setList([]);
//       setTotal(0);
//     } finally {
//       setLoading(false);
//     }
//   }

//   function startEdit(st) { setEditing({ ...st }); setEditErr({}); }
//   function cancelEdit() { setEditing(null); setEditErr({}); }

//   function validateEdit(f) {
//     const e = {};
//     if (!f.name?.trim()) e.name = "Required.";
//     if (!f.class?.trim()) e.class = "Required.";
//     if (!f.section?.trim()) e.section = "Required.";
//     if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Invalid email.";
//     return e;
//   }

//   async function saveEdit() {
//     const errs = validateEdit(editing);
//     setEditErr(errs);
//     if (Object.keys(errs).length) return;
//     try {
//       await api.put(`/students/${editing.id}`, {
//         name: editing.name.trim(),
//         class: editing.class.trim(),
//         section: editing.section.trim(),
//         email: editing.email?.trim() || null,
//       });
//       // Reload current view
//       if (q.trim()) {
//         await searchByRoll();
//       } else {
//         await loadAll(page);
//       }
//       setEditing(null);
//     } catch {
//       setServerError("Failed to save changes.");
//     }
//   }

//   async function remove(id) {
//     if (!window.confirm("Delete this student?")) return;
//     try {
//       await api.delete(`/students/${id}`);
//       // Reload current view
//       if (q.trim()) {
//         await searchByRoll();
//       } else {
//         await loadAll(page);
//       }
//     } catch {
//       setServerError("Failed to delete.");
//     }
//   }

//   const th = { textAlign: "left", padding: "10px 8px" };
//   const td = { padding: "10px 8px" };

//   return (
//     <div className="card">
//       <h2>Admin Dashboard</h2>

//       <div className="form" style={{ marginBottom: 16 }}>
//         <div className="row">
//           <label>Search by Roll No</label>
//           <div style={{ display: "flex", gap: 8 }}>
//             <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g., CS-001" />
//             <button onClick={searchByRoll}>Search</button>
//             <button onClick={() => { 
//               setQ(""); 
//               setPage(1); 
//               loadAll(1); 
//             }} type="button">Reset</button>
//           </div>
//         </div>
//       </div>

//       {/* Alphabetical Pagination */}
//       {!q.trim() && (
//         <div style={{ marginBottom: 16, display: "flex", flexWrap: "wrap", gap: 4 }}>
//           {alphabet.map(letter => (
//             <button
//               key={letter}
//               onClick={() => loadByLetter(letter)}
//               style={{
//                 padding: "8px 12px",
//                 border: "1px solid #d0d0d0",
//                 background: "transparent",
//                 cursor: "pointer",
//                 minWidth: 40
//               }}
//             >
//               {letter}
//             </button>
//           ))}
//         </div>
//       )}

//       {serverError && <div className="error" style={{ marginBottom: 12 }}>{serverError}</div>}
//       {loading && <p className="helper">Loading…</p>}
//       {!loading && list.length === 0 && <p className="helper">No records.</p>}

//       {list.length > 0 && (
//         <>
//           <div style={{ overflowX: "auto" }}>
//             <table style={{ width: "100%", borderCollapse: "collapse" }}>
//               <thead>
//                 <tr>
//                   <th style={th}>#</th>
//                   <th style={th}>Roll No</th>
//                   <th style={th}>Name</th>
//                   <th style={th}>Class</th>
//                   <th style={th}>Section</th>
//                   <th style={th}>Email</th>
//                   <th style={th}>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {list.map((s, i) => (
//                   <tr key={s.id} style={{ borderTop: "1px solid var(--border)" }}>
//                     <td style={td}>{i + 1}</td>
//                     <td style={td}>{s.rollNo}</td>
//                     <td style={td}>{s.name}</td>
//                     <td style={td}>{s.class}</td>
//                     <td style={td}>{s.section}</td>
//                     <td style={td}>{s.email || "-"}</td>
//                     <td style={td}>
//                       <button onClick={() => startEdit(s)}>Edit</button>
//                       <button onClick={() => remove(s.id)} style={{ marginLeft: 8, background: "var(--danger)", color: "white" }}>Delete</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Show numeric pagination only when not using alphabetical search */}
//           {!q.trim() && total > pageSize && (
//             <Pagination
//               page={page}
//               totalPages={totalPages}
//               onChange={(p) => setPage(p)}
//             />
//           )}
//         </>
//       )}

//       {editing && (
//         <div className="card" style={{ marginTop: 16 }}>
//           <h3>Edit Student</h3>
//           <div className="form">
//             <div className="row">
//               <label>Name</label>
//               <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
//               {editErr.name && <div className="error">{editErr.name}</div>}
//             </div>
//             <div className="row">
//               <label>Class</label>
//               <input value={editing.class} onChange={(e) => setEditing({ ...editing, class: e.target.value })} />
//               {editErr.class && <div className="error">{editErr.class}</div>}
//             </div>
//             <div className="row">
//               <label>Section</label>
//               <input value={editing.section} onChange={(e) => setEditing({ ...editing, section: e.target.value })} />
//               {editErr.section && <div className="error">{editErr.section}</div>}
//             </div>
//             <div className="row">
//               <label>Email</label>
//               <input value={editing.email || ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
//               {editErr.email && <div className="error">{editErr.email}</div>}
//             </div>

//             <div className="actions">
//               <button onClick={saveEdit}>Save</button>
//               <button type="button" onClick={cancelEdit}>Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ——— simple pagination component ——— */
// function Pagination({ page, totalPages, onChange }) {
//   const [gotoVal, setGotoVal] = useState("");

//   const pages = useMemo(() => {
//     const max = Math.min(totalPages, 7);
//     let start = Math.max(1, page - 3);
//     let end = start + max - 1;
//     if (end > totalPages) {
//       end = totalPages;
//       start = Math.max(1, end - max + 1);
//     }
//     return Array.from({ length: end - start + 1 }, (_, i) => start + i);
//   }, [page, totalPages]);

//   const btn = {
//     border: "1px solid #d0d0d0",
//     padding: "8px 12px",
//     marginRight: 6,
//     background: "transparent",
//     cursor: "pointer",
//     color: "#22c55e",
//   };
//   const active = {
//     ...btn,
//     background: "#ff4d4f",
//     color: "white",
//     borderColor: "#ff4d4f",
//   };
//   const disabled = {
//     ...btn,
//     opacity: 0.5,
//     cursor: "not-allowed",
//   };

//   return (
//     <div style={{
//       display: "flex",
//       alignItems: "center",
//       gap: 8,
//       marginTop: 16,
//       flexWrap: "wrap"
//     }}>
//       <button
//         style={page === 1 ? disabled : btn}
//         disabled={page === 1}
//         onClick={() => onChange(page - 1)}
//       >
//         ‹ Previous
//       </button>

//       {pages.map(p => (
//         <button
//           key={p}
//           style={p === page ? active : btn}
//           onClick={() => onChange(p)}
//         >
//           {p}
//         </button>
//       ))}

//       <button
//         style={page === totalPages ? disabled : btn}
//         disabled={page === totalPages}
//         onClick={() => onChange(page + 1)}
//       >
//         Next ›
//       </button>

//       <span style={{ marginLeft: 8 }}>Go to Page</span>
//       <input
//         value={gotoVal}
//         onChange={(e) => setGotoVal(e.target.value)}
//         placeholder=""
//         style={{ width: 70, padding: "8px 10px", border: "1px solid #d0d0d0", borderRadius: 4 }}
//       />
//       <button
//         style={btn}
//         onClick={() => {
//           const n = parseInt(gotoVal, 10);
//           if (!isNaN(n) && n >= 1 && n <= totalPages) onChange(n);
//           setGotoVal("");
//         }}
//       >
//         Go
//       </button>
//     </div>
//   );
// }






// import { useEffect, useMemo, useState } from "react";
// import api from "../api";

// // small helper for required label with asterisk
// function RequiredLabel({ children }) {
//   return (
//     <label>
//       {children} <span style={{ color: "crimson" }}>*</span>
//     </label>
//   );
// }

// export default function AdminDashboard() {
//   const [list, setList] = useState([]);
//   const [q, setQ] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [serverError, setServerError] = useState("");

//   const [editing, setEditing] = useState(null);

//   // paging + alpha filter
//   const [page, setPage] = useState(1);
//   const [pageSize] = useState(10);
//   const [alphaDigit, setAlphaDigit] = useState(null); // 1..26 => A..Z

//   async function loadAll() {
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get("/students");
//       setList(res.data || []);
//       setPage(1);
//     } catch {
//       setServerError("Failed to load students.");
//     } finally {
//       setLoading(false);
//     }
//   }
//   useEffect(() => {
//     loadAll();
//   }, []);

//   async function searchByRoll() {
//     if (!q.trim()) return loadAll();
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get(`/students/by-roll/${encodeURIComponent(q.trim())}`);
//       setList(res.data ? [res.data] : []);
//       setPage(1);
//       setAlphaDigit(null); // search isolate karta hai, alpha clear
//     } catch {
//       setList([]);
//       setServerError("No student found for this roll number.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   function startEdit(st) {
//     setEditing({ ...st });
//   }
//   function cancelEdit() {
//     setEditing(null);
//   }

//   // asterisk validation (no red error lines)
//   function isValidEditing(f) {
//     if (!f) return false;
//     const okName = !!f.name?.trim();
//     const okClass = !!f.class?.trim();
//     const okSection = !!f.section?.trim();
//     const okEmail = !f.email || /^\S+@\S+\.\S+$/.test(f.email);
//     return okName && okClass && okSection && okEmail;
//   }

//   async function saveEdit() {
//     if (!isValidEditing(editing)) return; // silently block; button bhi disabled hoga
//     try {
//       await api.put(`/students/${editing.id}`, {
//         name: editing.name.trim(),
//         class: editing.class.trim(),
//         section: editing.section.trim(),
//         email: editing.email?.trim() || null,
//       });
//       await loadAll();
//       setEditing(null);
//     } catch {
//       setServerError("Failed to save changes.");
//     }
//   }

//   async function remove(id) {
//     if (!window.confirm("Delete this student?")) return;
//     try {
//       await api.delete(`/students/${id}`);
//       setList((arr) => arr.filter((x) => x.id !== id));
//     } catch {
//       setServerError("Failed to delete.");
//     }
//   }

//   // derive A..Z from digit
//   const alphaChar = useMemo(() => {
//     if (!alphaDigit) return null;
//     const code = "A".charCodeAt(0) + (alphaDigit - 1);
//     return String.fromCharCode(code);
//   }, [alphaDigit]);

//   // sort by name, apply alpha filter, then paginate
//   const filteredSorted = useMemo(() => {
//     let arr = [...list];
//     // sort by name (case-insensitive), then rollNo as tiebreaker
//     arr.sort((a, b) => {
//       const an = (a.name || "").toLowerCase();
//       const bn = (b.name || "").toLowerCase();
//       if (an < bn) return -1;
//       if (an > bn) return 1;
//       const ar = (a.rollNo || "").toLowerCase();
//       const br = (b.rollNo || "").toLowerCase();
//       if (ar < br) return -1;
//       if (ar > br) return 1;
//       return 0;
//     });
//     // alpha filter
//     if (alphaChar) {
//       arr = arr.filter((x) => (x.name || "").toUpperCase().startsWith(alphaChar));
//     }
//     return arr;
//   }, [list, alphaChar]);

//   const totalPages = useMemo(() => {
//     return Math.max(1, Math.ceil(filteredSorted.length / pageSize));
//   }, [filteredSorted.length, pageSize]);

//   const pageData = useMemo(() => {
//     const start = (page - 1) * pageSize;
//     return filteredSorted.slice(start, start + pageSize);
//   }, [filteredSorted, page, pageSize]);

//   // clamp page if filter changes and current page goes out of range
//   useEffect(() => {
//     if (page > totalPages) setPage(1);
//   }, [totalPages, page]);

//   const th = { textAlign: "left", padding: "10px 8px" };
//   const td = { padding: "10px 8px" };

//   return (
//     <div className="card">
//       <h2>Admin Dashboard</h2>

//       {/* search */}
//       <div className="form" style={{ marginBottom: 16 }}>
//         <div className="row">
//           <label>Search by Roll No</label>
//           <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//             <input
//               value={q}
//               onChange={(e) => setQ(e.target.value)}
//               placeholder="e.g., CS-001"
//             />
//             <button onClick={searchByRoll}>Search</button>
//             <button onClick={loadAll} type="button">
//               Reset
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* alpha filter 1..26 => A..Z */}
//       <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
//         {[...Array(26)].map((_, i) => {
//           const digit = i + 1;
//           const isActive = alphaDigit === digit;
//           return (
//             <button
//               key={digit}
//               type="button"
//               onClick={() => {
//                 setAlphaDigit(isActive ? null : digit);
//                 setPage(1);
//               }}
//               style={{
//                 padding: "6px 10px",
//                 borderRadius: 6,
//                 border: "1px solid var(--border)",
//                 background: isActive ? "var(--primary)" : "transparent",
//                 color: isActive ? "white" : "inherit",
//                 cursor: "pointer",
//               }}
//               title={`Show names starting with ${String.fromCharCode(64 + digit)}`}
//             >
//               {digit}
//             </button>
//           );
//         })}
//       </div>

//       {/* paging summary */}
//       <div style={{ marginBottom: 8 }}>
//         {alphaChar ? (
//           <small>
//             showing names for letter {alphaChar} • {filteredSorted.length} result
//             {filteredSorted.length !== 1 ? "s" : ""}
//           </small>
//         ) : (
//           <small>
//             total {filteredSorted.length} record
//             {filteredSorted.length !== 1 ? "s" : ""} • page {page} of {totalPages}
//           </small>
//         )}
//       </div>

//       {serverError && (
//         <div className="error" style={{ marginBottom: 12 }}>
//           {serverError}
//         </div>
//       )}
//       {loading && <p className="helper">Loading…</p>}
//       {!loading && pageData.length === 0 && <p className="helper">No records.</p>}

//       {pageData.length > 0 && (
//         <div style={{ overflowX: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={th}>#</th>
//                 <th style={th}>Roll No</th>
//                 <th style={th}>Name</th>
//                 <th style={th}>Class</th>
//                 <th style={th}>Section</th>
//                 <th style={th}>Email</th>
//                 <th style={th}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {pageData.map((s, i) => (
//                 <tr key={s.id} style={{ borderTop: "1px solid var(--border)" }}>
//                   <td style={td}>{(page - 1) * pageSize + i + 1}</td>
//                   <td style={td}>{s.rollNo}</td>
//                   <td style={td}>{s.name}</td>
//                   <td style={td}>{s.class}</td>
//                   <td style={td}>{s.section}</td>
//                   <td style={td}>{s.email || "-"}</td>
//                   <td style={td}>
//                     <button onClick={() => startEdit(s)}>Edit</button>
//                     <button
//                       onClick={() => remove(s.id)}
//                       style={{ marginLeft: 8, background: "var(--danger)", color: "white" }}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* pagination controls */}
//           <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
//             <button
//               type="button"
//               onClick={() => setPage((p) => Math.max(1, p - 1))}
//               disabled={page === 1}
//             >
//               Prev
//             </button>
//             {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
//               <button
//                 key={p}
//                 onClick={() => setPage(p)}
//                 style={{
//                   padding: "6px 10px",
//                   borderRadius: 6,
//                   border: "1px solid var(--border)",
//                   background: p === page ? "var(--primary)" : "transparent",
//                   color: p === page ? "white" : "inherit",
//                 }}
//               >
//                 {p}
//               </button>
//             ))}
//             <button
//               type="button"
//               onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//               disabled={page === totalPages}
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       )}

//       {editing && (
//         <div className="card" style={{ marginTop: 16 }}>
//           <h3>Edit Student</h3>
//           <div className="form">
//             <div className="row">
//               <RequiredLabel>Name</RequiredLabel>
//               <input
//                 value={editing.name || ""}
//                 onChange={(e) => setEditing({ ...editing, name: e.target.value })}
//               />
//             </div>
//             <div className="row">
//               <RequiredLabel>Class</RequiredLabel>
//               <input
//                 value={editing.class || ""}
//                 onChange={(e) => setEditing({ ...editing, class: e.target.value })}
//               />
//             </div>
//             <div className="row">
//               <RequiredLabel>Section</RequiredLabel>
//               <input
//                 value={editing.section || ""}
//                 onChange={(e) => setEditing({ ...editing, section: e.target.value })}
//               />
//             </div>
//             <div className="row">
//               <label>Email</label>
//               <input
//                 value={editing.email || ""}
//                 onChange={(e) => setEditing({ ...editing, email: e.target.value })}
//                 placeholder="optional"
//               />
//             </div>

//             <div className="actions" style={{ display: "flex", gap: 8 }}>
//               <button onClick={saveEdit} disabled={!isValidEditing(editing)}>
//                 Save
//               </button>
//               <button type="button" onClick={cancelEdit}>
//                 Cancel
//               </button>
//             </div>
//             {!isValidEditing(editing) && (
//               <small style={{ marginTop: 8, display: "block", opacity: 0.8 }}>
//                 fields marked with * are required. email must be valid if provided.
//               </small>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }








import { useEffect, useMemo, useState } from "react";
import api from "../api";

export default function AdminDashboard() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const [editing, setEditing] = useState(null);

  // paging + alpha filter
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [alphaLetter, setAlphaLetter] = useState(null);
  const [gotoVal, setGotoVal] = useState("");

  async function loadAll() {
    try {
      setLoading(true);
      setServerError("");
      const res = await api.get("/students");
      setList(res.data || []);
      setPage(1);
    } catch {
      setServerError("Failed to load students.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadAll();
  }, []);

  async function searchByRoll() {
    if (!q.trim()) return loadAll();
    try {
      setLoading(true);
      setServerError("");
      const res = await api.get(`/students/by-roll/${encodeURIComponent(q.trim())}`);
      setList(res.data ? [res.data] : []);
      setPage(1);
      setAlphaLetter(null);
    } catch {
      setList([]);
      setServerError("No student found for this roll number.");
    } finally {
      setLoading(false);
    }
  }

  function startEdit(st) {
    setEditing({ ...st });
  }
  function cancelEdit() {
    setEditing(null);
  }

  async function saveEdit() {
    try {
      await api.put(`/students/${editing.id}`, {
        name: editing.name,
        class: editing.class,
        section: editing.section,
        email: editing.email,
      });
      await loadAll();
      setEditing(null);
    } catch {
      setServerError("Failed to save changes.");
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this student?")) return;
    try {
      await api.delete(`/students/${id}`);
      setList((arr) => arr.filter((x) => x.id !== id));
    } catch {
      setServerError("Failed to delete.");
    }
  }

  // sort + alpha filter
  const filteredSorted = useMemo(() => {
    let arr = [...list];
    arr.sort((a, b) => (a.name || "").localeCompare(b.name || "", undefined, { sensitivity: "base" }));
    if (alphaLetter) {
      arr = arr.filter((x) => (x.name || "").toUpperCase().startsWith(alphaLetter));
    }
    return arr;
  }, [list, alphaLetter]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(filteredSorted.length / pageSize)),
    [filteredSorted.length, pageSize]
  );

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredSorted.slice(start, start + pageSize);
  }, [filteredSorted, page, pageSize]);

  const windowPages = useMemo(() => {
    const windowSize = 5;
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, start + windowSize - 1);
    start = Math.max(1, end - windowSize + 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [page, totalPages]);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const th = { textAlign: "left", padding: "10px 8px" };
  const td = { padding: "10px 8px" };

  return (
    <div className="card">
      <h2>Admin Dashboard</h2>

      {/* search */}
      <div className="form" style={{ marginBottom: 16 }}>
        <div className="row">
          <label>Search by Roll No</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g., CS-001"
            />
            <button onClick={searchByRoll}>Search</button>
            <button onClick={loadAll} type="button">
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* alpha filter A–Z */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
        {alphabet.map((letter) => (
          <button
            key={letter}
            type="button"
            onClick={() => {
              setAlphaLetter(alphaLetter === letter ? null : letter);
              setPage(1);
            }}
            style={{
              padding: "6px 10px",
              borderRadius: 6,
              border: "1px solid var(--border)",
              background: alphaLetter === letter ? "var(--primary)" : "transparent",
              color: alphaLetter === letter ? "white" : "inherit",
              cursor: "pointer",
            }}
          >
            {letter}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: 8 }}>
        {alphaLetter ? (
          <small>
            showing names for letter {alphaLetter} • {filteredSorted.length} record
            {filteredSorted.length !== 1 ? "s" : ""}
          </small>
        ) : (
          <small>
            total {filteredSorted.length} record
            {filteredSorted.length !== 1 ? "s" : ""} • page {page} of {totalPages}
          </small>
        )}
      </div>

      {serverError && (
        <div className="error" style={{ marginBottom: 12 }}>
          {serverError}
        </div>
      )}
      {loading && <p className="helper">Loading…</p>}
      {!loading && pageData.length === 0 && <p className="helper">No records.</p>}

      {pageData.length > 0 && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>#</th>
                <th style={th}>Roll No</th>
                <th style={th}>Name</th>
                <th style={th}>Class</th>
                <th style={th}>Section</th>
                <th style={th}>Email</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((s, i) => (
                <tr key={s.id} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={td}>{(page - 1) * pageSize + i + 1}</td>
                  <td style={td}>{s.rollNo}</td>
                  <td style={td}>{s.name}</td>
                  <td style={td}>{s.class}</td>
                  <td style={td}>{s.section}</td>
                  <td style={td}>{s.email || "-"}</td>
                  <td style={td}>
                    <button onClick={() => startEdit(s)}>Edit</button>
                    <button
                      onClick={() => remove(s.id)}
                      style={{ marginLeft: 8, background: "var(--danger)", color: "white" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* pagination controls */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 8,
              marginTop: 16,
            }}
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{
                padding: "8px 12px",
                borderRadius: 4,
                border: "1px solid #d0d0d0",
                background: page === 1 ? "#2a2a2a" : "#111",
                color: "#fff",
                cursor: page === 1 ? "not-allowed" : "pointer",
              }}
            >
              Previous
            </button>

            {windowPages.map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 4,
                  border: "1px solid #d0d0d0",
                  background: p === page ? "#0a84ff" : "transparent",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                {p}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{
                padding: "8px 12px",
                borderRadius: 4,
                border: "1px solid #d0d0d0",
                background: page === totalPages ? "#2a2a2a" : "#111",
                color: "#fff",
                cursor: page === totalPages ? "not-allowed" : "pointer",
              }}
            >
              Next
            </button>

            <span style={{ marginLeft: 8, color: "#fff" }}>Go to Page</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={gotoVal}
              onChange={(e) => setGotoVal(e.target.value)}
              style={{
                width: 70,
                padding: "8px 10px",
                border: "1px solid #d0d0d0",
                borderRadius: 4,
                background: "#0b0f17",
                color: "#fff",
                textAlign: "center",
              }}
            />
            <button
              onClick={() => {
                const n = parseInt(gotoVal, 10);
                if (!isNaN(n) && n >= 1 && n <= totalPages) setPage(n);
                setGotoVal("");
              }}
              style={{
                padding: "8px 12px",
                borderRadius: 4,
                border: "1px solid #d0d0d0",
                background: "#0a84ff",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Go
            </button>
          </div>
        </div>
      )}

      {editing && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Edit Student</h3>
          <div className="form">
            <div className="row">
              <label>Name</label>
              <input
                value={editing.name || ""}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              />
            </div>
            <div className="row">
              <label>Class</label>
              <input
                value={editing.class || ""}
                onChange={(e) => setEditing({ ...editing, class: e.target.value })}
              />
            </div>
            <div className="row">
              <label>Section</label>
              <input
                value={editing.section || ""}
                onChange={(e) => setEditing({ ...editing, section: e.target.value })}
              />
            </div>
            <div className="row">
              <label>Email</label>
              <input
                value={editing.email || ""}
                onChange={(e) => setEditing({ ...editing, email: e.target.value })}
              />
            </div>

            <div className="actions" style={{ display: "flex", gap: 8 }}>
              <button onClick={saveEdit}>Save</button>
              <button type="button" onClick={cancelEdit}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}







// import { useEffect, useMemo, useState } from "react";
// import api from "../api";

// export default function AdminDashboard() {
//   const [list, setList] = useState([]);
//   const [q, setQ] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [serverError, setServerError] = useState("");
//   const [editing, setEditing] = useState(null);

//   // paging + numeric alpha filter
//   const [page, setPage] = useState(1);
//   const [pageSize] = useState(10);
//   const [alphaIndex, setAlphaIndex] = useState(null); // 1..26 => A..Z
//   const [gotoVal, setGotoVal] = useState("");

//   async function loadAll() {
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get("/students");
//       setList(res.data || []);
//       setPage(1);
//     } catch {
//       setServerError("Failed to load students.");
//     } finally {
//       setLoading(false);
//     }
//   }
//   useEffect(() => { loadAll(); }, []);

//   async function searchByRoll() {
//     if (!q.trim()) return loadAll();
//     try {
//       setLoading(true);
//       setServerError("");
//       const res = await api.get(`/students/by-roll/${encodeURIComponent(q.trim())}`);
//       setList(res.data ? [res.data] : []);
//       setPage(1);
//       setAlphaIndex(null); // search isolate karta hai, alpha clear
//     } catch {
//       setList([]);
//       setServerError("No student found for this roll number.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   function startEdit(st) { setEditing({ ...st }); }
//   function cancelEdit() { setEditing(null); }

//   async function saveEdit() {
//     try {
//       await api.put(`/students/${editing.id}`, {
//         name: editing.name,
//         class: editing.class,
//         section: editing.section,
//         email: editing.email,
//       });
//       await loadAll();
//       setEditing(null);
//     } catch {
//       setServerError("Failed to save changes.");
//     }
//   }

//   async function remove(id) {
//     if (!window.confirm("Delete this student?")) return;
//     try {
//       await api.delete(`/students/${id}`);
//       setList((arr) => arr.filter((x) => x.id !== id));
//     } catch {
//       setServerError("Failed to delete.");
//     }
//   }

//   // helper: 1..26 -> 'A'..'Z'
//   const alphaLetter = useMemo(() => {
//     if (!alphaIndex) return null;
//     return String.fromCharCode("A".charCodeAt(0) + (alphaIndex - 1));
//   }, [alphaIndex]);

//   // sort by name, apply alpha filter, then paginate
//   const filteredSorted = useMemo(() => {
//     let arr = [...list];
//     arr.sort((a, b) =>
//       (a.name || "").localeCompare(b.name || "", undefined, { sensitivity: "base" })
//     );
//     if (alphaLetter) {
//       arr = arr.filter((x) => (x.name || "").toUpperCase().startsWith(alphaLetter));
//     }
//     return arr;
//   }, [list, alphaLetter]);

//   const totalPages = useMemo(
//     () => Math.max(1, Math.ceil(filteredSorted.length / pageSize)),
//     [filteredSorted.length, pageSize]
//   );

//   const pageData = useMemo(() => {
//     const start = (page - 1) * pageSize;
//     return filteredSorted.slice(start, start + pageSize);
//   }, [filteredSorted, page, pageSize]);

//   // numeric page window: Previous 1 2 3 4 5 Next
//   const windowPages = useMemo(() => {
//     const windowSize = 5;
//     let start = Math.max(1, page - 2);
//     let end = Math.min(totalPages, start + windowSize - 1);
//     start = Math.max(1, end - windowSize + 1);
//     return Array.from({ length: end - start + 1 }, (_, i) => start + i);
//   }, [page, totalPages]);

//   const th = { textAlign: "left", padding: "10px 8px" };
//   const td = { padding: "10px 8px" };

//   return (
//     <div className="card">
//       <h2>Admin Dashboard</h2>

//       {/* search */}
//       <div className="form" style={{ marginBottom: 16 }}>
//         <div className="row">
//           <label>Search by Roll No</label>
//           <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//             <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g., CS-001" />
//             <button onClick={searchByRoll}>Search</button>
//             <button onClick={loadAll} type="button">Reset</button>
//           </div>
//         </div>
//       </div>

//       {/* numeric alpha filter 1..26 => A..Z */}
//       <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
//         {Array.from({ length: 26 }, (_, i) => i + 1).map((n) => {
//           const active = alphaIndex === n;
//           return (
//             <button
//               key={n}
//               type="button"
//               onClick={() => { setAlphaIndex(active ? null : n); setPage(1); }}
//               title={`${n} = ${String.fromCharCode(64 + n)}`}
//               style={{
//                 padding: "6px 10px",
//                 borderRadius: 6,
//                 border: "1px solid var(--border)",
//                 background: active ? "var(--primary)" : "transparent",
//                 color: active ? "white" : "inherit",
//                 cursor: "pointer",
//                 minWidth: 36,
//               }}
//             >
//               {n}
//             </button>
//           );
//         })}
//       </div>

//       {/* summary */}
//       <div style={{ marginBottom: 8 }}>
//         {alphaLetter ? (
//           <small>showing names for letter {alphaLetter} • {filteredSorted.length} record{filteredSorted.length !== 1 ? "s" : ""}</small>
//         ) : (
//           <small>total {filteredSorted.length} record{filteredSorted.length !== 1 ? "s" : ""} • page {page} of {totalPages}</small>
//         )}
//       </div>

//       {serverError && <div className="error" style={{ marginBottom: 12 }}>{serverError}</div>}
//       {loading && <p className="helper">Loading…</p>}
//       {!loading && pageData.length === 0 && <p className="helper">No records.</p>}

//       {pageData.length > 0 && (
//         <div style={{ overflowX: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={th}>#</th>
//                 <th style={th}>Roll No</th>
//                 <th style={th}>Name</th>
//                 <th style={th}>Class</th>
//                 <th style={th}>Section</th>
//                 <th style={th}>Email</th>
//                 <th style={th}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {pageData.map((s, i) => (
//                 <tr key={s.id} style={{ borderTop: "1px solid var(--border)" }}>
//                   <td style={td}>{(page - 1) * pageSize + i + 1}</td>
//                   <td style={td}>{s.rollNo}</td>
//                   <td style={td}>{s.name}</td>
//                   <td style={td}>{s.class}</td>
//                   <td style={td}>{s.section}</td>
//                   <td style={td}>{s.email || "-"}</td>
//                   <td style={td}>
//                     <button onClick={() => startEdit(s)}>Edit</button>
//                     <button onClick={() => remove(s.id)} style={{ marginLeft: 8, background: "var(--danger)", color: "white" }}>
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* bottom pagination (records paging) */}
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               flexWrap: "wrap",
//               gap: 8,
//               marginTop: 16,
//             }}
//           >
//             <button
//               type="button"
//               onClick={() => setPage((p) => Math.max(1, p - 1))}
//               disabled={page === 1}
//               style={{
//                 padding: "8px 12px",
//                 borderRadius: 4,
//                 border: "1px solid #d0d0d0",
//                 background: page === 1 ? "#2a2a2a" : "#111",
//                 color: "#fff",
//                 cursor: page === 1 ? "not-allowed" : "pointer",
//               }}
//             >
//               Previous
//             </button>

//             {windowPages.map((p) => (
//               <button
//                 key={p}
//                 onClick={() => setPage(p)}
//                 style={{
//                   padding: "8px 12px",
//                   borderRadius: 4,
//                   border: "1px solid #d0d0d0",
//                   background: p === page ? "#0a84ff" : "transparent",
//                   color: "#fff",
//                   cursor: "pointer",
//                 }}
//               >
//                 {p}
//               </button>
//             ))}

//             <button
//               type="button"
//               onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//               disabled={page === totalPages}
//               style={{
//                 padding: "8px 12px",
//                 borderRadius: 4,
//                 border: "1px solid #d0d0d0",
//                 background: page === totalPages ? "#2a2a2a" : "#111",
//                 color: "#fff",
//                 cursor: page === totalPages ? "not-allowed" : "pointer",
//               }}
//             >
//               Next
//             </button>

//             <span style={{ marginLeft: 8, color: "#fff" }}>Go to Page</span>
//             <input
//               type="number"
//               min="1"
//               max={totalPages}
//               value={gotoVal}
//               onChange={(e) => setGotoVal(e.target.value)}
//               style={{
//                 width: 70,
//                 padding: "8px 10px",
//                 border: "1px solid #d0d0d0",
//                 borderRadius: 4,
//                 background: "#0b0f17",
//                 color: "#fff",
//                 textAlign: "center",
//               }}
//             />
//             <button
//               onClick={() => {
//                 const n = parseInt(gotoVal, 10);
//                 if (!isNaN(n) && n >= 1 && n <= totalPages) setPage(n);
//                 setGotoVal("");
//               }}
//               style={{
//                 padding: "8px 12px",
//                 borderRadius: 4,
//                 border: "1px solid #d0d0d0",
//                 background: "#0a84ff",
//                 color: "#fff",
//                 cursor: "pointer",
//               }}
//             >
//               Go
//             </button>
//           </div>
//         </div>
//       )}

//       {editing && (
//         <div className="card" style={{ marginTop: 16 }}>
//           <h3>Edit Student</h3>
//           <div className="form">
//             <div className="row">
//               <label>Name</label>
//               <input value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
//             </div>
//             <div className="row">
//               <label>Class</label>
//               <input value={editing.class || ""} onChange={(e) => setEditing({ ...editing, class: e.target.value })} />
//             </div>
//             <div className="row">
//               <label>Section</label>
//               <input value={editing.section || ""} onChange={(e) => setEditing({ ...editing, section: e.target.value })} />
//             </div>
//             <div className="row">
//               <label>Email</label>
//               <input value={editing.email || ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
//             </div>

//             <div className="actions" style={{ display: "flex", gap: 8 }}>
//               <button onClick={saveEdit}>Save</button>
//               <button type="button" onClick={cancelEdit}>Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
