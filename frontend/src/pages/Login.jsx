import React, { useState } from "react";
import api from "../api/api";
import useStore from "../store/useStore";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [e, setE] = useState("");
  const [p, setP] = useState("");
  const setUser = useStore(s => s.setUser);
  const nav = useNavigate();
  const onSub = async (ev) => {
    ev.preventDefault();
    try {
      const r = await api.post("/auth/login", { email: e, pass: p });
      setUser(r.data.user, r.data.token);
      nav("/");
    } catch (err) {
      alert(err.response?.data?.msg || err.message);
    }
  };
  return (
    <form onSubmit={onSub} className="max-w-md mx-auto">
      <h2 className="text-xl mb-2">Login</h2>
      <input value={e} onChange={e=>setE(e.target.value)} placeholder="email" className="block w-full mb-2" />
      <input value={p} onChange={e=>setP(e.target.value)} placeholder="pass" type="password" className="block w-full mb-2" />
      <button type="submit" className="bg-blue-500 text-white px-3 py-1">Login</button>
    </form>
  );
}
