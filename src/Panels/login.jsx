/*import { Link } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log("Login submitted:", { email, password });
  };

  return (
    <div className="auth-container">
      <div className="auth-card hover-target">
        
        <img src="\src\assets\pngwing.com (3).png"  className="miku"></img>
        <h2>Login to CICADA</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="use-template-btn" style={{marginTop: "10px"}}>
            Login
          </button>
        </form>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </div>
    </div>
  );
};

export default Login;*/
/*import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const users = JSON.parse(localStorage.getItem("users")) || [];
    
    const validUser = users.find(
      (user) => user.email === email && user.password === password
    );
    
    if (validUser) {
      
      localStorage.setItem("currentUser", JSON.stringify(validUser));
      alert(`Welcome back, ${validUser.name}!`);
      navigate("/"); 
    } else {
     
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card hover-target">
        
        <img src="/src/assets/pngwing.com (3).png" alt="Mascot" className="miku" />
        <h2>Login to CICADA</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="use-template-btn" style={{marginTop: "10px"}}>
            Login
          </button>
        </form>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </div>
    </div>
  );
};

export default Login;*/
/*import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = ({ setAuth }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", { email, password });
    
    // Set authentication to true and redirect to Dashboard
    setAuth(true);
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card hover-target">
        <img src="/src/assets/pngwing.com (3).png" className="miku" alt="logo" />
        <h2>Login to CICADA</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="use-template-btn" style={{marginTop: "10px"}}>
            Login
          </button>
        </form>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </div>
    </div>
  );
};

export default Login;*/
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (validUser) {
      sessionStorage.setItem("currentUser", JSON.stringify(validUser));

      alert(`Welcome back, ${validUser.name}!`);
      navigate("/");
    } else {
      alert("Invalid email or password ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card hover-target">

        <img src="/src/assets/pngwing.com (3).png" alt="Mascot" className="miku" />

        <h2>Login to CICADA</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="use-template-btn" style={{ marginTop: "10px" }}>
            Login
          </button>
        </form>

        <p>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>

      </div>
    </div>
  );
};

export default Login;