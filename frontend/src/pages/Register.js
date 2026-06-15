import UserRegister from "../components/UserRegister";

function Register() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">User Registration</h2>
        <UserRegister />
      </div>
    </div>
  );
}

export default Register;