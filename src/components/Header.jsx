import logo from "../images/Globe.svg";

function Header() {
  return (
    <header>
      <img className="global-logo" src={logo} alt="Global Logo" />
      <h1>Travel Journal</h1>
    </header>
  );
}

export default Header;
