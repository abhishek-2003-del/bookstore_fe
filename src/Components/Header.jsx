import {
  faFacebook,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Dropdown, DropdownItem } from "flowbite-react";

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const logout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <>
      <div className="flex justify-between items-center px-5 py-3">
        <img
          className="w-10"
          src="https://img.freepik.com/premium-vector/book-logo-template-design-education-icon-sign-symbol_752732-614.jpg"
          alt="logo"
        />

        <h1 className="text-3xl font-extrabold ms-35">Book Store</h1>

        <div className="flex items-center">
          <FontAwesomeIcon icon={faInstagram} />
          <span className="ms-5">
            <FontAwesomeIcon icon={faXTwitter} />
          </span>
          <span className="ms-5">
            <FontAwesomeIcon icon={faFacebook} />
          </span>

          {!isLoggedIn ? (
            <Link to="/login">
              <button className="border rounded-2xl font-bold hover:bg-black hover:text-white p-3 ms-5">
                Login
              </button>
            </Link>
          ) : (
            <Dropdown
              label={
                <div>
                  <img className="w-5" src="https://static.thenounproject.com/png/2906690-200.png" alt="" />
                </div>
              }
              dismissOnClick={false}
              className="text-black ms-5"
            >
              <DropdownItem onClick={() => navigate("/profile")}>
                Profile
              </DropdownItem>
              <DropdownItem onClick={logout}>
                Log Out
              </DropdownItem>
            </Dropdown>
          )}
        </div>
      </div>

      <div className="bg-black text-white flex justify-center items-center gap-5 h-10">
        <h1>Home</h1>
        <h1>Books</h1>
        <h1>Career</h1>
        <h1>Contact</h1>
      </div>
    </>
  );
};

export default Header;
