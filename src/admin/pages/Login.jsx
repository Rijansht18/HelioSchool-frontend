import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../auth/AuthContext";

const loginSchema = z.object({
  email: z.string().email({ message: "Enter a valid email" }),
  password: z.string().min(6, { message: "Min 6 characters" }),
});

export default function Login() {
  const { login, error: authError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || "/admin";

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const parsed = loginSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors = parsed.error.formErrors.fieldErrors;
      setErrors(fieldErrors);
      return;
    }

    try {
      setLoading(true);
      console.log("🔄 Attempting login...");

      // Call auth login
      const userData = await login(form);
      console.log("✅ Login successful in component");

      // DEBUG: Check localStorage immediately
      setTimeout(() => {
        const savedToken = localStorage.getItem("helioschool_token");
        const savedUser = localStorage.getItem("helioschool_admin_user");
        console.log("🔍 Login Debug - localStorage:", {
          token: savedToken
            ? `Present (${savedToken.length} chars)`
            : "Missing",
          user: savedUser ? "Present" : "Missing",
        });
      }, 100);

      setForm({ email: "", password: "" });
      navigate(redirectPath, { replace: true });
    } catch (err) {
      console.error("❌ Login error:", err);
      setServerError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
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

        <h2>Welcome back</h2>
        <p className="text-muted">Sign in to manage the school site</p>

        {(serverError || authError) && (
          <div className="alert alert-danger" role="alert">
            {serverError || authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={form.email}
              onChange={handleChange}
              placeholder="admin@helio.edu"
              disabled={loading}
              autoComplete="email"
              aria-describedby="emailHelp"
            />
            {errors.email && (
              <div className="invalid-feedback" id="emailError">
                {errors.email[0]}
              </div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              disabled={loading}
              autoComplete="current-password"
            />
            {errors.password && (
              <div className="invalid-feedback" id="passwordError">
                {errors.password[0]}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 mt-3"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Signing in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="auth-footer mb-0">
            No account? <Link to="/admin/register">Create one</Link>
          </p>
          <p className="text-muted small mt-2">
            Demo: admin@helio.edu / password123
          </p>
        </div>
      </div>
    </div>
  );
}
