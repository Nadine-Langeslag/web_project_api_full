import { useState } from "react";
import { Link } from "react-router-dom";

const Register = ({ onRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onRegister(email, password);
  }

  return (
    <div className="register">
      <form className="register__form" onSubmit={handleSubmit}>
        <h2 className="register__title">Regístrate</h2>
        <fieldset className="register__content">
          <input
            type="email"
            className="register__input"
            name="email"
            id="register-email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <input
            type="password"
            className="register__input"
            name="password"
            id="register-password"
            placeholder="Tu contraseña"
            value={password}
            minLength="8"
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button className="register__button" type="submit">
            Regístrate
          </button>
        </fieldset>
        <div className="register__signup">
          <p className="signup__text">¿Ya eres miembro? </p>
          <Link to="/signin" className="signup__link">
            Inicia sesión aquí
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
