import { Outlet } from "react-router-dom";
import Nav from "./Nav.jsx";

export default function Layout() {
  return (
    <div className="app">
      <Nav />
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}