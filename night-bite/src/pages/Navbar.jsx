import "../index.css";
import ios from '../images/ios.png';
import android from '../images/android.png';

const Navbar = () => {
  return (
    <>
      <div className="background-use">
        <div className="navbar">
          <div>
            <img src="/brand-logo.svg" alt="Brand Logo" width="120" />
          </div>
          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Menu</a>
            <a href="#">Franchise</a>
          </div>
        </div>
        <h1>ORDER LATE NIGHT MILES</h1>
        <div className="download-app">
          <img src={ios} alt="image" />
          <img src={android} alt="image" />
        </div>
      </div>
    </>
  );
};

export default Navbar;
