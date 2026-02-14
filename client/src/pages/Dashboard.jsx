import { useEffect, useState, useContext } from "react";
import { api } from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { token } = useContext(AuthContext);
  const [regs, setRegs] = useState([]);

  useEffect(() => {
    api.get("/register/my", {
      headers: { Authorization: "Bearer " + token }
    }).then(res => setRegs(res.data));
  }, []);

  return (
    <div>
      <h2>My Events</h2>
      {regs.map(r => <div key={r._id}>{r.event.name}</div>)}
    </div>
  );
}
