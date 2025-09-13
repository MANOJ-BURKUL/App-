import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/auth/test")
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage("Backend not reachable!"));
  }, []);

  return (
    <div>
      <h1>Backend Test</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
