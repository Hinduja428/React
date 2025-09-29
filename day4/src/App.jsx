import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordIsValid = password.length >= 6;

  const emailError = touched.email && !emailIsValid ? "Enter a valid email." : "";
  const passwordError = touched.password && !passwordIsValid ? "Use 6+ characters." : "";

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });

    if (!emailIsValid || !passwordIsValid) return;

    // For demo only — do NOT log passwords in production
    console.log("Email:", email);
    console.log("Password:", password);
    alert("Login details logged to console!");
  };

  return (
    <div
      style={{
        maxWidth: 360,
        margin: "40px auto",
        padding: 20,
        border: "1px solid #ddd",
        borderRadius: 8,
        fontFamily: "system-ui, Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 12 }}>Login</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            placeholder="you@example.com"
            required
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid #ccc",
            }}
          />
          {emailError && (
            <div style={{ color: "crimson", marginTop: 6, fontSize: 13 }}>
              {emailError}
            </div>
          )}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Password</label>
          <input
