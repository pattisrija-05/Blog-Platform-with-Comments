import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Account() {
  const { user, updateAccount } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        name: form.name,
        email: form.email
      };

      if (form.password) {
        payload.password = form.password;
      }

      await updateAccount(payload);
      setForm((current) => ({ ...current, password: "" }));
      setMessage("Account updated successfully.");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="narrow-page stack">
      <div className="page-heading">
        <p className="eyebrow">Account</p>
        <h1>Manage your profile.</h1>
      </div>
      <form className="form-stack" onSubmit={handleSubmit}>
        {message && <p className="alert success">{message}</p>}
        {error && <p className="alert error">{error}</p>}
        <label>
          Name
          <input name="name" value={form.name} onChange={updateField} required />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            required
          />
        </label>
        <label>
          New password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            placeholder="Leave blank to keep current password"
            minLength="6"
          />
        </label>
        <button className="button primary-button">Save Account</button>
      </form>
    </section>
  );
}
