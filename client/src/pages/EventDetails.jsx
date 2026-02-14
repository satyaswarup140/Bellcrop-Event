import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import { useSelector } from "react-redux";

export default function EventDetails() {
  const { id } = useParams();
  const [event,setEvent]=useState(null);
  const token = useSelector(s=>s.auth.token);

  useEffect(()=>{
    api.get("/events/"+id).then(r=>setEvent(r.data));
  },[]);

  const register = async () => {
    await api.post("/register/"+id,{},{
      headers:{ Authorization:"Bearer "+token }
    });
    alert("Registered!");
  };

  if(!event) return null;

  return (
    <div className="container card">
      <h2>{event.name}</h2>
      <p>{event.description}</p>
      <p>{event.location}</p>
      <p>{event.category}</p>

      {token
        ? <button onClick={register}>Register</button>
        : <p>Login required</p>}
    </div>
  );
}
