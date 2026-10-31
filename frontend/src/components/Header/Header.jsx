import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.svg";

const Header = ({ isAuthenticated, email, onSignOut }) => {
  const { pathname } = useLocation();

  return (
    <header className="header">
      <img src={logo} alt="Around the U.S logo" className="logo header__logo" />

      {isAuthenticated ? (
        <div className="header__nav">
          <span className="header__email">{email}</span>

          <button className="header__button" type="button" onClick={onSignOut}>
            Cerrar sesión
          </button>
        </div>
      ) : (
        <div className="header__nav">
          {pathname === "/signup" ? (
            <Link className="header__link" to="/signin">
              Iniciar sesión
            </Link>
          ) : (
            <Link className="header__link" to="/signup">
              Registrarse
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
