import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { ThemeConsumer } from "../contexts/ThemeContext";
import { FaMoon,FaSun } from "react-icons/fa";
import { LocaleConsumer } from "../contexts/LocaleContext";

function Navigation({ logout }) {
  return (
    <LocaleConsumer>
      {
        ({ locale, toggleLocale }) => {
          return (
            <nav className="navigation">
              <ul>
                <li><Link to={'/'}>Home</Link></li>
                <li><Link to={'/notes/new'}>{locale === 'id' ? 'Tambah Catatan' : 'Add Notes'}</Link></li>
                <li><Link to={'/archives'}>{locale === 'id' ? 'Arsipan...' : 'Archived...'}</Link></li>
                <ThemeConsumer>
                  {({ theme, toggleTheme }) => {
                    return <button className="theme" onClick={toggleTheme}>{theme === 'light' ? <FaMoon /> : <FaSun />}</button>;
                  }}
                </ThemeConsumer>
                <li><button className="translate" onClick={toggleLocale}>{locale === 'id' ? 'en' : 'id'}</button></li>
                <li><button onClick={logout}>Log Out</button></li>
              </ul>
            </nav>
          )
        }
      }
    </LocaleConsumer>
  );
}

Navigation.propTypes = {
  logout: PropTypes.func.isRequired,
};

export default Navigation;