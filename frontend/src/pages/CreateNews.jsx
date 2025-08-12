import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function CreateNews(){
  const [t, setT] = useState("");
  const [s, setS] = useState("");
  const [d, setD] = useState("");
  const [img, setImg] = useState("");
  const nav = useNavigate();
  const onSub = async (ev) => {
    ev.preventDefault();
    try {
      const r = await api.post("/news", { title: t, short_des: s, des: d, img });
      nav("/news/"+r.data._id);
    } catch (e) {
      alert(e.response?.data?.msg || e.message);
    }
  };
  return (
    <form onSubmit={onSub} className="max-w-lg mx-auto space-y-2">
      <input value={t} onChange={e=>setT(e.target.value)} placeholder="title" className="block w-full" />
      <input value={s} onChange={e=>setS(e.target.value)} placeholder="short des" className="block w-full" />
      <input value={img} onChange={e=>setImg(e.target.value)} placeholder="img url" className="block w-full" />
      <textarea value={d} onChange={e=>setD(e.target.value)} placeholder="des" className="block w-full" />
      <button type="submit" className="bg-green-600 text-white px-3 py-1">Publish</button>
    </form>
  );
}
