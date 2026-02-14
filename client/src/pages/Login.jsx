import { useState } from "react";
import { api } from "../services/api";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const dispatch = useDispatch();
  const nav = useNavigate();

  const submit = async () => {
    const res = await api.post("/auth/login",{email,password});
    dispatch(login(res.data.token));
    nav("/");
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <input placeholder="email" onChange={e=>setEmail(e.target.value)} />
      <input placeholder="password" type="password"
        onChange={e=>setPassword(e.target.value)} />
      <button onClick={submit}>Login</button>
    </div>
  );
}
