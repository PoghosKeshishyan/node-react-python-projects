import { NavLink, useNavigate } from "react-router-dom";

export function AdminNavbar() {
  const navigate = useNavigate();

  const hanldeSignOut = () => {
    const question = window.confirm(`Are you sure you want to log out of your account?`);

    if (question) {
      localStorage.removeItem('token');
      navigate('/admin/login');
    }
  }

  return (
    <div className="AdminNavbar">
      <h1>Welcome To <span>TRAVEL</span> Site Admin Panel</h1>

      <div className="right-side">
        <nav>
          <NavLink to='/admin'>Home</NavLink>
          <NavLink to='/admin/collection_files'>Collection Files</NavLink>
          <NavLink to='/admin/messages'>Messages</NavLink>
        </nav>

        <button className="sign-out-btn" onClick={() => hanldeSignOut()}>Sign Out</button>
      </div>
    </div>
  );
}