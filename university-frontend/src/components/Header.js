import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();
  return (
    <header className="app-header">
      <div className="wrap">
        
   <div className="brand">
  <img
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSoDpLBLBTT0HRCVbsjbFjsDi8EiTVH1K1KQ&s"
    alt="University Logo"
  />
  <span>🎓 University Management System</span>
</div>


        <nav>
          <Link className={pathname === "/login" ? "active" : ""} to="/login">Login</Link>
          <Link className={pathname === "/signup" ? "active" : ""} to="/signup">Sign Up</Link>
        </nav>
      </div>
    </header>
  );
}
