// src/auth.js
export function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

export function setUser(u) {
  localStorage.setItem("user", JSON.stringify(u));
}

export function clearUser() {
  localStorage.removeItem("user");
}

export function isAdmin(u) {
  return u?.role === "Admin" || u?.role === 1 || u?.role === "1";
}

export function isStudent(u) {
  return u?.role === "Student" || u?.role === 0 || u?.role === "0";
}
