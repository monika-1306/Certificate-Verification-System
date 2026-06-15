import AdminLogin from "../components/AdminLogin";

function Login() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Admin Login</h2>
        <AdminLogin />
      </div>
    </div>
  );
}

export default Login;