import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useParams } from "react-router-dom";

export default function NewsDetail(){
  const { id } = useParams();
  const [n, setN] = useState(null);
  useEffect(()=>{ api.get("/news/"+id).then(r=>setN(r.data)).catch(e=>console.log(e)) },[id]);
  if(!n) return <div>Loading...</div>;
  return (
    <div>
      <h1 className="text-2xl mb-2">{n.title}</h1>
      <img src={n.img} alt="" className="max-w-md mb-2" />
      <p className="mb-2">{n.short_des}</p>
      <div>{n.des}</div>
    </div>
  );
}
