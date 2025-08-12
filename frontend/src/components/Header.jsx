import React from "react";
import { Link } from "react-router-dom";
import useStore from "../store/useStore";

export default function Header(){
  const user = useStore(s => s.user);
  const logout = useStore(s => s.logout);
  return (
    <header className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between">
        <div><Link to="/">NewsPortal</Link></div>
        <nav className="space-x-4">
          <Link to="/news">All News</Link>
          {user ? <>
            <Link to="/create">Create</Link>
            <Link to="/dash">Dash</Link>
            <button onClick={logout}>Logout</button>
          </> : <>
            <Link to="/login">Login</Link>
            <Link to="/register">Reg</Link>
          </>}
        </nav>
      </div>
    </header>
  );
}
