import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import LoginInput from "../components/LoginInput";
import { login } from "../utils/api";

function LoginPage({ loginSuccess }) {
  async function onLogin({ email, password }) {
    const { error, data } = await login({ email, password });
    !error ? loginSuccess(data) : null;
  }

  return (
    <div className="auth-page">
      <h2>Sign In ^_^</h2>
      <LoginInput login={onLogin} />
      <p>Dont have an account ? <Link to="/register">Sign Up</Link></p>
    </div>
  );
}

LoginPage.propTypes = {
  loginSuccess: PropTypes.func.isRequired,
}

export default LoginPage;