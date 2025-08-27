import React from "react";
import PropTypes from "prop-types";

function RegisterInput({ register }) {
  const [name, setName] = React.useState([]);
  const [email, setEmail] = React.useState([]);
  const [password, setPassword] = React.useState([]);
  const [confirmPassword, setConfirmPassword] = React.useState([]);
  const [error, setError] = React.useState([]);

  function onSubmitHandler(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      setError("Password dan Konfirmasi Password tidak sama!");
      return;
    }

    setError("");
    register({ name, email, password });
  }

  return (
    <form onSubmit={onSubmitHandler} className="auth-form">
      <input type="text" placeholder="Nama" value={name} onChange={(event) => setName(event.target.value)} />
      <input  type="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
      <input type="password" placeholder="Password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      <input type="password" placeholder="Confirm Password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
      {error && <p className="auth-error">{error}</p>}
      <button>Register</button>
    </form>
  );
}

RegisterInput.propTypes = {
  register: PropTypes.func.isRequired,
};

export default RegisterInput;