import React from "react";
import PropTypes from "prop-types";

function LoginInput({ login }) {
  const [email, setEmail] = React.useState([]);
  const [password, setPassword] = React.useState([]);

  function onSubmitEventHandler(event) {
    event.preventDefault();
    login({ email, password });
  }

  return (
    <form onSubmit={onSubmitEventHandler} className="auth-form">
      <input type="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} />
      <button>Log In</button>
    </form>
  );
}

LoginInput.propTypes = {
  login: PropTypes.func.isRequired,
};

export default LoginInput;
