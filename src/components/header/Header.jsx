import scss from "./Header.module.scss";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <div id={scss.header}>
      <div className="container">
        <div className={scss.header}>
          <h3>logo</h3>
          <nav>
            <NavLink to="/">
              <p>home</p>
            </NavLink>
            <NavLink to="/admin">
              <p>admin</p>
            </NavLink>
            <NavLink to="/contact">
              <p>contact</p>
            </NavLink>
          </nav>
        </div>
      </div>
    </div>
  );
}
export default Header;
