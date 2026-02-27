import "./Login.css";

function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Login</h1>
        <form>
          <div>
            <input type="email" placeholder="Enter Email" required />
          </div>
          <div>
            <input type="password" placeholder="Enter Password" required />
          </div>
          <div>
            <button type="submit">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
