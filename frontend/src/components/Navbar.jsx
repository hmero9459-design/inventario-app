import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container d-flex justify-content-between">
        <span className="navbar-brand fw-bold">Inventario</span>

        <div className="d-flex gap-3 align-items-center">
          <NavLink to="/dashboard" className="text-white text-decoration-none">
            Dashboard
          </NavLink>

          <NavLink to="/products" className="text-white text-decoration-none">
            Inventario
          </NavLink>

          <button className="btn btn-outline-danger btn-sm" onClick={logout}>
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
}
