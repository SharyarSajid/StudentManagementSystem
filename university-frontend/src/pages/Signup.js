// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import api from "../api";

// const initial = { name: "", email: "", password: "", role: "0", rollNo: "", class: "", section: "" };

// export default function Signup() {
//   const [form, setForm] = useState(initial);
//   const [touched, setTouched] = useState({});
//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [serverError, setServerError] = useState("");
//   const nav = useNavigate();

//   const isStudent = form.role === "0";
//   const validators = {
//     name: (v) => !v.trim() ? "Required." : v.trim().length < 2 ? "At least 2 characters." : "",
//     email: (v) => !v.trim() ? "Required." : !/^\S+@\S+\.\S+$/.test(v) ? "Invalid email." : "",
//     password: (v) => !v ? "Required." : v.length < 6 ? "At least 6 characters." : "",
//     role: (v) => (v !== "0" && v !== "1") ? "Invalid role." : "",
//     rollNo: (v) => isStudent ? (!v.trim() ? "Required for students." : "") : "",
//     class: (v) => isStudent ? (!v.trim() ? "Required for students." : "") : "",
//     section: (v) => isStudent ? (!v.trim() ? "Required for students." : "") : "",
//   };
//   const validateField = (n, v) => (validators[n] ? validators[n](v) : "");
//   const validateAll = () => {
//     const next = {};
//     Object.keys(validators).forEach((k) => (next[k] = validateField(k, form[k])));
//     if (!isStudent) { delete next.rollNo; delete next.class; delete next.section; }
//     return next;
//   };

//   function onChange(e) {
//     const { name, value } = e.target;
//     setForm((f) => ({ ...f, [name]: value }));
//     if (touched[name]) setErrors((er) => ({ ...er, [name]: validateField(name, value) }));
//   }
//   function onBlur(e) {
//     const { name } = e.target;
//     setTouched((t) => ({ ...t, [name]: true }));
//     setErrors((er) => ({ ...er, [name]: validateField(name, form[name]) }));
//   }

//   async function onSubmit(e) {
//     e.preventDefault();
//     const next = validateAll();
//     setErrors(next);
//     setTouched((t) => { const all = { ...t }; Object.keys(validators).forEach((k) => (all[k] = true)); return all; });
//     if (Object.values(next).some(Boolean)) return;

//     setSubmitting(true);
//     setServerError("");
//     try {
//       const payload = {
//         name: form.name.trim(),
//         email: form.email.trim().toLowerCase(),
//         password: form.password,
//         role: parseInt(form.role, 10),
//         rollNo: isStudent ? form.rollNo.trim() : null,
//         class: isStudent ? form.class.trim() : null,
//         section: isStudent ? form.section.trim() : null,
//       };
//       await api.post("/auth/signup", payload);
//       nav("/login");
//     } catch (err) {
//       const msg = err?.response?.data?.message || err?.response?.data?.title || "Sign up failed.";
//       setServerError(msg);
//       if (/exists/i.test(msg)) setErrors((er) => ({ ...er, email: msg }));
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   return (
//     <div className="card">
//       <h2>Create Account</h2>
//       <p className="helper">Select your role and fill the form.</p>
//       {serverError && <div className="error" role="alert">{serverError}</div>}

//       <form className="form" onSubmit={onSubmit} noValidate>
//         <div className="row">
//           <label>Name</label>
//           <input name="name" value={form.name} onChange={onChange} onBlur={onBlur} placeholder="e.g., Ali Raza" />
//           {touched.name && errors.name && <div className="error">{errors.name}</div>}
//         </div>

//         <div className="row">
//           <label>Email</label>
//           <input name="email" type="email" value={form.email} onChange={onChange} onBlur={onBlur} placeholder="you@example.com" />
//           {touched.email && errors.email && <div className="error">{errors.email}</div>}
//         </div>

//         <div className="row">
//           <label>Password</label>
//           <input name="password" type="password" value={form.password} onChange={onChange} onBlur={onBlur} placeholder="At least 6 characters" />
//           {touched.password && errors.password && <div className="error">{errors.password}</div>}
//         </div>

//         <div className="row">
//           <label>Role</label>
//           <div className="radio-row">
//             <label><input type="radio" name="role" value="0" checked={form.role === "0"} onChange={onChange} onBlur={onBlur} /> Student</label>
//             <label><input type="radio" name="role" value="1" checked={form.role === "1"} onChange={onChange} onBlur={onBlur} /> Admin</label>
//           </div>
//           {touched.role && errors.role && <div className="error">{errors.role}</div>}
//         </div>

//         {isStudent && (
//           <div className="inline">
//             <div className="row">
//               <label>Roll No</label>
//               <input name="rollNo" value={form.rollNo} onChange={onChange} onBlur={onBlur} placeholder="e.g., CS-001" />
//               {touched.rollNo && errors.rollNo && <div className="error">{errors.rollNo}</div>}
//             </div>
//             <div className="row">
//               <label>Class</label>
//               <input name="class" value={form.class} onChange={onChange} onBlur={onBlur} placeholder="e.g., BSCS" />
//               {touched.class && errors.class && <div className="error">{errors.class}</div>}
//             </div>
//             <div className="row">
//               <label>Section</label>
//               <input name="section" value={form.section} onChange={onChange} onBlur={onBlur} placeholder="e.g., A" />
//               {touched.section && errors.section && <div className="error">{errors.section}</div>}
//             </div>
//           </div>
//         )}

//         <div className="actions">
//           <button type="submit" disabled={submitting}>{submitting ? "Creating..." : "Create Account"}</button>
//           <span className="helper">Already have an account? <Link to="/login">Login</Link></span>
//         </div>
//       </form>
//     </div>
//   );
// }







import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

const initial = {
  name: "",
  email: "",
  password: "",
  role: "0",
  rollNo: "",
  class: "",
  section: "",
};



export default function Signup() {
  const [form, setForm] = useState(initial);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const nav = useNavigate();

  const isStudent = form.role === "0";

  const validators = {
    name: (v) =>
      !v.trim() ? "Required." : v.trim().length < 2 ? "At least 2 characters." : "",
    email: (v) =>
      !v.trim() ? "Required." : !/^\S+@\S+\.\S+$/.test(v) ? "Invalid email." : "",
    password: (v) => (!v ? "Required." : v.length < 6 ? "At least 6 characters." : ""),
    role: (v) => (v !== "0" && v !== "1" ? "Invalid role." : ""),
    rollNo: (v) => (isStudent ? (!v.trim() ? "Required for students." : "") : ""),
    class: (v) => (isStudent ? (!v.trim() ? "Required for students." : "") : ""),
    section: (v) => (isStudent ? (!v.trim() ? "Required for students." : "") : ""),
  };

  const validateField = (n, v) => (validators[n] ? validators[n](v) : "");
  const validateAll = () => {
    const next = {};
    Object.keys(validators).forEach((k) => (next[k] = validateField(k, form[k])));
    if (!isStudent) {
      delete next.rollNo;
      delete next.class;
      delete next.section;
    }
    return next;
  };


  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (touched[name]) setErrors((er) => ({ ...er, [name]: validateField(name, value) }));
  }

  function onBlur(e) {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((er) => ({ ...er, [name]: validateField(name, form[name]) }));
  }

  const isInvalid = (name) => touched[name] && Boolean(errors[name]);

  async function onSubmit(e) {
    e.preventDefault();
    const next = validateAll();
    setErrors(next);
    const allTouched = { ...touched };
    Object.keys(validators).forEach((k) => (allTouched[k] = true));
    setTouched(allTouched);
    if (Object.values(next).some(Boolean)) return;

    setSubmitting(true);
    setServerError("");
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: parseInt(form.role, 10),
        rollNo: isStudent ? form.rollNo.trim() : null,
        class: isStudent ? form.class.trim() : null,
        section: isStudent ? form.section.trim() : null,
      };
      await api.post("/auth/signup", payload);
      nav("/login");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Sign up failed.";
      setServerError(msg);
      if (/exists/i.test(msg)) setErrors((er) => ({ ...er, email: msg }));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="card">
      <h2>Create Account</h2>
      <p className="helper">Select your role and fill the form.</p>
      {serverError && (
        <div className="error" role="alert">
          {serverError}
        </div>
      )}

      <form className="form" onSubmit={onSubmit} noValidate>
        <div className="row">
          <label className="label required" htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="e.g., Ali Raza"
            className={isInvalid("name") ? "input invalid" : "input"}
          />
        </div>

        <div className="row">
          <label className="label required" htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="you@example.com"
            className={isInvalid("email") ? "input invalid" : "input"}
          />
        </div>

        <div className="row">
          <label className="label required" htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="At least 6 characters"
            className={isInvalid("password") ? "input invalid" : "input"}
          />
        </div>

        <div className="row">
          <span className="label required">Role</span>
          <div className={`radio-row ${isInvalid("role") ? "invalid" : ""}`}>
            <label>
              <input
                type="radio"
                name="role"
                value="0"
                checked={form.role === "0"}
                onChange={onChange}
                onBlur={onBlur}
              />{" "}
              Student
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="1"
                checked={form.role === "1"}
                onChange={onChange}
                onBlur={onBlur}
              />{" "}
              Admin
            </label>
          </div>
        </div>

        {isStudent && (
          <div className="inline">
            <div className="row">
              <label className="label required" htmlFor="rollNo">Roll No</label>
              <input
                id="rollNo"
                name="rollNo"
                value={form.rollNo}
                onChange={onChange}
                onBlur={onBlur}
                placeholder="e.g., CS-001"
                className={isInvalid("rollNo") ? "input invalid" : "input"}
              />
            </div>

            <div className="row">
              <label className="label required" htmlFor="class">Class</label>
              <input
                id="class"
                name="class"
                value={form.class}
                onChange={onChange}
                onBlur={onBlur}
                placeholder="e.g., BSCS"
                className={isInvalid("class") ? "input invalid" : "input"}
              />
            </div>

            <div className="row">
              <label className="label required" htmlFor="section">Section</label>
              <input
                id="section"
                name="section"
                value={form.section}
                onChange={onChange}
                onBlur={onBlur}
                placeholder="e.g., A"
                className={isInvalid("section") ? "input invalid" : "input"}
              />
            </div>
          </div>
        )}

        <div className="actions">
          <button type="submit" disabled={submitting}>
            {submitting ? "Creating..." : "Create Account"}
          </button>
          <span className="helper">
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </div>
      </form>
    </div>
  );
}
