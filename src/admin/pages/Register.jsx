import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../auth/AuthContext";

const registerSchema = z
  .object({
    name: z.string().min(2, { message: "Name is required" }),
    email: z.string().email({ message: "Enter a valid email" }),
    password: z.string().min(6, { message: "Min 6 characters" }),
    confirmPassword: z.string().min(6, { message: "Confirm your password" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const parsed = registerSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors = parsed.error.formErrors.fieldErrors;
      setErrors(fieldErrors);
      return;
    }

    try {
      setLoading(true);
      await register(form);
      navigate("/admin", { replace: true });
    } catch (err) {
      setServerError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-icon">H</div>
          <div>
            <div className="brand-name">Helio Admin</div>
            <div className="brand-sub">Control Center</div>
          </div>
        </div>
        <h2>Create account</h2>
        <p className="text-muted">Set up admin access with mock data</p>

        {serverError && <div className="alert alert-danger">{serverError}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="form-label">Full name</label>
          <input
            type="text"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Priya Sharma"
            disabled={loading}
          />
          {errors.name && (
            <div className="invalid-feedback">{errors.name[0]}</div>
          )}

          <label className="form-label mt-3">Email</label>
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="admin@helio.edu"
            disabled={loading}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email[0]}</div>
          )}

          <label className="form-label mt-3">Password</label>
          <input
            type="password"
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
            disabled={loading}
          />
          {errors.password && (
            <div className="invalid-feedback">{errors.password[0]}</div>
          )}

          <label className="form-label mt-3">Confirm password</label>
          <input
            type="password"
            className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            placeholder="••••••••"
            disabled={loading}
          />
          {errors.confirmPassword && (
            <div className="invalid-feedback">{errors.confirmPassword[0]}</div>
          )}

          <button className="btn btn-primary w-100 mt-4" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="auth-footer">
          Already registered? <Link to="/admin/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

