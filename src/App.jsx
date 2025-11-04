import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (value) => {
  return value.includes("@") && value.includes(".");
};


  const handleEmailChange = (e) => {
    const v = e.target.value;
    setEmail(v);
    if (v === "" || validateEmail(v)) setEmailError("");
    else setEmailError("Invalid email format");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    setEmail("");
    setPassword("");
  };

  const isFormInvalid = !validateEmail(email) || password.length < 6;

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Sign In</h1>
        <form onSubmit={handleSubmit} className="form">
          <label className="label">Email</label>
          <input
            className={`input ${emailError ? "input-error" : ""}`}
            type="text"
            value={email}
            onChange={handleEmailChange}
            placeholder="name@example.com"
            required
          />
          {emailError && <div className="error">{emailError}</div>}

          <label className="label">Password</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            required
          />
          {password.length > 0 && password.length < 6 && (
            <div className="error">Password must be at least 6 characters</div>
          )}

          <button className="btn" type="submit" disabled={isFormInvalid}>
            Submit
          </button>
        </form>
        <div className="note">Password length & email format are validated</div>
      </div>
    </div>
  );
}

export default App;
