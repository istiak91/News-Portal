import React, { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";

export default function Home(){
  const [arr, setArr] = useState([]);
  useEffect(()=>{ api.get("/news/top").then(r=>setArr(r.data)).catch(e=>console.log(e)) },[]);
  return (
    <div>
      <h1 className="text-2xl mb-4">Top news</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {arr.map(n=>(
          <div key={n._id} className="border p-3">
            <h3 className="font-bold"><Link to={"/news/"+n._id}>{n.title}</Link></h3>
            <p>{n.short_des}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
