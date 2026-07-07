import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="brand">
          <strong>Gestor</strong>
          <span>Clientes & Orçamentos</span>
        </div>

        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Início
          </NavLink>
          <NavLink to="/clientes" className={({ isActive }) => (isActive ? "active" : "")}>
            Clientes
          </NavLink>
        </nav>
      </div>
    </header>
  );
}