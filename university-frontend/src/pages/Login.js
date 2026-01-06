// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import api from "../api";

// export default function Login() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [touched, setTouched] = useState({});
//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [serverError, setServerError] = useState("");
//   const nav = useNavigate();

//   const validators = {
//     email: (v) => !v.trim() ? "Required." : !/^\S+@\S+\.\S+$/.test(v) ? "Invalid email." : "",
//     password: (v) => !v ? "Required." : "",
//   };

//   const validateField = (n, v) => (validators[n] ? validators[n](v) : "");
//   const validateAll = () => {
//     const next = {};
//     Object.keys(validators).forEach((k) => (next[k] = validateField(k, form[k])));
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
//     setTouched({ email: true, password: true });
//     if (Object.values(next).some(Boolean)) return;

//     setSubmitting(true);
//     setServerError("");
//     try {
//       const res = await api.post("/auth/login", {
//         email: form.email.trim().toLowerCase(),
//         password: form.password,
//       });
//       const user = res.data;
//       localStorage.setItem("user", JSON.stringify(user));
//       if (user.role === "Admin") nav("/admin");
//       else nav("/student");
//     } catch (err) {
//       const msg = err?.response?.data?.message || "Invalid email or password.";
//       setServerError(msg);
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   return (
//     <div className="card">
//       <h2>Login</h2>
//       <p className="helper">Enter your email and password to continue.</p>
//       {serverError && <div className="error" role="alert">{serverError}</div>}

//       <form className="form" onSubmit={onSubmit} noValidate>
//         <div className="row">
//           <label>Email</label>
//           <input name="email" type="email" value={form.email} onChange={onChange} onBlur={onBlur} placeholder="you@example.com" />
//           {touched.email && errors.email && <div className="error">{errors.email}</div>}
//         </div>

//         <div className="row">
//           <label>Password</label>
//           <input name="password" type="password" value={form.password} onChange={onChange} onBlur={onBlur} placeholder="Your password" />
//           {touched.password && errors.password && <div className="error">{errors.password}</div>}
//         </div>

//         <div className="actions">
//           <button type="submit" disabled={submitting}>{submitting ? "Logging in..." : "Login"}</button>
//           <span className="helper">No account? <Link to="/signup">Create one</Link></span>
//         </div>
//       </form>
//     </div>
//   );
// }








// // src/pages/Login.jsx
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import api from "../api";

// export default function Login() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [touched, setTouched] = useState({});
//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [serverError, setServerError] = useState("");
//   const nav = useNavigate();

//   const validators = {
//     email: (v) =>
//       !v.trim() ? "Required." : !/^\S+@\S+\.\S+$/.test(v) ? "Invalid email." : "",
//     password: (v) => (!v ? "Required." : ""),
//   };

//   const validateField = (n, v) => (validators[n] ? validators[n](v) : "");
//   const validateAll = () => {
//     const next = {};
//     Object.keys(validators).forEach((k) => (next[k] = validateField(k, form[k])));
//     return next;
//   };

//   function onChange(e) {
//     const { name, value } = e.target;
//     setForm((f) => ({ ...f, [name]: value }));
//     if (touched[name])
//       setErrors((er) => ({ ...er, [name]: validateField(name, value) }));
//   }

//   function onBlur(e) {
//     const { name } = e.target;
//     setTouched((t) => ({ ...t, [name]: true }));
//     setErrors((er) => ({ ...er, [name]: validateField(name, form[name]) }));
//   }

//   const isInvalid = (name) => touched[name] && Boolean(errors[name]);

//   async function onSubmit(e) {
//     e.preventDefault();
//     const next = validateAll();
//     setErrors(next);
//     setTouched({ email: true, password: true });
//     if (Object.values(next).some(Boolean)) return;

//     setSubmitting(true);
//     setServerError("");
//     try {
//       const res = await api.post("/auth/login", {
//         email: form.email.trim().toLowerCase(),
//         password: form.password,
//       });
//       const user = res.data;
//       localStorage.setItem("user", JSON.stringify(user));
//       if (user.role === "Admin") nav("/admin");
//       else nav("/student");
//     } catch (err) {
//       const msg = err?.response?.data?.message || "Invalid email or password.";
//       setServerError(msg);
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   return (
//     <div className="card">
//       <h2>Login</h2>
//       <p className="helper">Enter your email and password to continue.</p>
//       {serverError && (
//         <div className="error" role="alert">
//           {serverError}
//         </div>
//       )}

//       <form className="form" onSubmit={onSubmit} noValidate>
//         <div className="row">
//           <label className="label required" htmlFor="email">
//             Email
//           </label>
//           <input
//             id="email"
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={onChange}
//             onBlur={onBlur}
//             placeholder="you@example.com"
//             className={isInvalid("email") ? "input invalid" : "input"}
//             aria-invalid={isInvalid("email")}
//             aria-describedby={isInvalid("email") ? "email-error" : undefined}
//           />
//           {isInvalid("email") && (
//             <div id="email-error" className="error">
//               {errors.email}
//             </div>
//           )}
//         </div>

//         <div className="row">
//           <label className="label required" htmlFor="password">
//             Password
//           </label>
//           <input
//             id="password"
//             name="password"
//             type="password"
//             value={form.password}
//             onChange={onChange}
//             onBlur={onBlur}
//             placeholder="Your password"
//             className={isInvalid("password") ? "input invalid" : "input"}
//             aria-invalid={isInvalid("password")}
//             aria-describedby={isInvalid("password") ? "password-error" : undefined}
//           />
//           {isInvalid("password") && (
//             <div id="password-error" className="error">
//               {errors.password}
//             </div>
//           )}
//         </div>

//         <div className="actions">
//           <button type="submit" disabled={submitting}>
//             {submitting ? "Logging in..." : "Login"}
//           </button>
//           <span className="helper">
//             No account? <Link to="/signup">Create one</Link>
//           </span>
//         </div>
//       </form>
//     </div>
//   );
// }








import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const nav = useNavigate();

  const validators = {
    email: (v) =>
      !v.trim() ? "Required." : !/^\S+@\S+\.\S+$/.test(v) ? "Invalid email." : "",
    password: (v) => (!v ? "Required." : ""),
  };

  const validateField = (n, v) => (validators[n] ? validators[n](v) : "");
  const validateAll = () => {
    const next = {};
    Object.keys(validators).forEach((k) => (next[k] = validateField(k, form[k])));
    return next;
  };

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (touched[name])
      setErrors((er) => ({ ...er, [name]: validateField(name, value) }));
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
    setTouched({ email: true, password: true });
    if (Object.values(next).some(Boolean)) return;

    setSubmitting(true);
    setServerError("");
    try {
      const res = await api.post("/auth/login", {
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      const user = res.data;
      localStorage.setItem("user", JSON.stringify(user));
      if (user.role === "Admin") nav("/admin");
      else nav("/student");
    } catch (err) {
      const msg = err?.response?.data?.message || "Invalid email or password.";
      setServerError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <p className="helper">Enter your email and password to continue.</p>
      {serverError && (
        <div className="error" role="alert">
          {serverError}
        </div>
      )}

      <form className="form" onSubmit={onSubmit} noValidate>
        <div className="row">
          <label className="label required" htmlFor="email">
            Email
          </label>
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
          <label className="label required" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="Your password"
            className={isInvalid("password") ? "input invalid" : "input"}
          />
        </div>

        <div className="actions">
          <button type="submit" disabled={submitting}>
            {submitting ? "Logging in..." : "Login"}
          </button>
          <span className="helper">
            No account? <Link to="/signup">Create one</Link>
          </span>
        </div>
      </form>
    </div>
  );
}
