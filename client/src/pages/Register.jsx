import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form,setForm]=useState({});
  const nav = useNavigate();

  const submit = async () => {
    await api.post("/auth/register",form);
    nav("/login");
  };

  return (
    <div className="container">
      <h2>Create Account</h2>
      <input placeholder="name" onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="email" onChange={e=>setForm({...form,email:e.target.value})}/>
      <input placeholder="password" type="password"
        onChange={e=>setForm({...form,password:e.target.value})}/>
      <button onClick={submit}>Register</button>
    </div>
  );
}
