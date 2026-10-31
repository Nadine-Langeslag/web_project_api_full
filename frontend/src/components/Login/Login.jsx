import { useState } from "react";
import { Link } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onLogin(email, password);
  }

  return (
    <div className="login">
      <form className="login__form" onSubmit={handleSubmit}>
        <h2 className="login__title">Inicia sesión</h2>
        <fieldset className="login__content">
          <input
            type="email"
            className="login__input"
            name="email"
            id="login-email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <input
            type="password"
            className="login__input"
            name="password"
            id="login-password"
            placeholder="Tu contraseña"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button className="login__button" type="submit">
            Inicia sesión
          </button>
        </fieldset>
        <div className="login__signup">
          <p className="signup__text">¿Aún no eres miembro?</p>
          <Link to="/signup" className="signup__link">
            Regístrate aquí
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
