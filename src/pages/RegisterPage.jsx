import React from "react";
import { Link, useNavigate } from "react-router-dom";
import RegisterInput from "../components/RegisterInput";
import { register } from "../utils/api";

function RegisterPage() {
  const navigate = useNavigate();

  async function onRegisterHandler(user) {
    const { error } = await register(user);
    !error ? navigate('/') : null ;       
  }

  return (
    <div className="auth-page">
      <h2>Sign Up Your Account</h2>
      <RegisterInput register={onRegisterHandler} />
      <p>Already have an account ? <Link to="/">Log In</Link></p>  
    </div>
  )
}

export default RegisterPage;