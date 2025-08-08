import React from "react";
import "./LoginSignup.css";

import logo from "../../assets/logo.png";


function LoginSignup() {
  return (
    <div className="container">
      <div className="left-panel">
        <img src={logo} alt="Better Market" className="logo" />
        <p className="description">
          Say hello to global food and beverage producers and suppliers, all in one place.
        </p>
      </div>

      <div className="right-panel">
        <h2>Let's get started with a few simple steps</h2>
        <form className="signup-form">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>FullName</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Password</label>
          <input type="password" placeholder="Enter password" required />

          <button type="submit">Sign up</button>

          <p className="terms">
            By signing up you agree to our <a href="#">Terms of Service</a>.<br />
            Already have an account? <a href="#">Log in</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginSignup;
