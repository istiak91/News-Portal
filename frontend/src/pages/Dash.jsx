import React, { useEffect, useState } from "react";
import api from "../api/api";
import useStore from "../store/useStore";
import { Link } from "react-router-dom";

export default function Dash(){
  const u = useStore(s => s.user);
  const [arr, setArr] = useState([]);
  useEffect(()=>{ if(u) api.get("/news?authorId="+u.id).then(r=>setArr(r.data)).catch(e=>console.log(e)) },[u]);
  const del = async (id) => {
    if(!confirm("delete?")) return;
    try {
      await api.delete("/news/"+id);
      setArr(a=>a.filter(x=>x._id !== id));
    } catch (e) { alert(e.response?.data?.msg || e.message) }
  };
  if(!u) return <div>Please login</div>;
  return (
    <div>
      <h1 className="text-2xl mb-3">My news</h1>
      <Link to="/create" className="mb-3 inline-block bg-blue-500 text-white px-3 py-1">Create</Link>
      <div className="space-y-3">
        {arr.map(n=>(
          <div key={n._id} className="border p-3">
            <h3 className="font-bold">{n.title}</h3>
            <div className="mt-2">
              <Link to={"/news/"+n._id} className="mr-2">View</Link>
              <button onClick={()=>del(n._id)} className="text-red-600">Del</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
