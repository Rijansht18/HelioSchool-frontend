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

  // Check if passwords match for real-time validation
  const passwordsMatch = form.password && form.confirmPassword && form.password === form.confirmPassword;
  const passwordsMismatch = form.password && form.confirmPassword && form.password !== form.confirmPassword;

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-lg border-0 rounded">
              <div className="card-body p-4">
                {/* Logo/Title */}
                <div className="text-center mb-4">
                  <h1 className="fs-2 fw-bold text-primary mb-2">Helio Admin</h1>
                  <p className="text-muted mb-0">Create your admin account</p>
                </div>

                {serverError && (
                  <div className="alert alert-danger" role="alert">
                    {serverError}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Priya Sharma"
                      disabled={loading}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name[0]}</div>
                    )}
                  </div>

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
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email[0]}</div>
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
                    />
                    {errors.password && (
                      <div className="invalid-feedback">{errors.password[0]}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">
                      Confirm Password
                    </label>
                    <div className="input-group">
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        className={`form-control ${errors.confirmPassword || passwordsMismatch ? "is-invalid" : passwordsMatch ? "is-valid" : ""}`}
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="••••••••"
                        disabled={loading}
                      />
                      {passwordsMatch && (
                        <span className="input-group-text bg-success text-white">
                          <i className="bi bi-check-circle"></i>
                        </span>
                      )}
                      {passwordsMismatch && (
                        <span className="input-group-text bg-danger text-white">
                          <i className="bi bi-x-circle"></i>
                        </span>
                      )}
                    </div>
                    {errors.confirmPassword && (
                      <div className="invalid-feedback">{errors.confirmPassword[0]}</div>
                    )}
                    {passwordsMismatch && !errors.confirmPassword && (
                      <div className="text-danger fs-6 mt-1">Passwords do not match</div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Creating account...
                      </>
                    ) : (
                      "Register"
                    )}
                  </button>
                </form>

                <div className="mt-4 text-center">
                  <p className="fs-6 mb-0">
                    Already registered? <Link to="/admin/login">Login</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

