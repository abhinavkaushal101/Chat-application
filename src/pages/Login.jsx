import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // later connect to backend/Firebase
    navigate("/chat");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-transparent" >
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-lg p-6 rounded-xl w-80"
      >
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
        />
        <button className="w-full bg-blue-500 text-white p-2 rounded">
          Login
        </button>
        <p className="text-sm mt-3">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
