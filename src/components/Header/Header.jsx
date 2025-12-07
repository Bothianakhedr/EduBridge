import { FaArrowRight } from "react-icons/fa";
import { navItems } from "./nav-data";

const Header = () => {
  return (
    <header>
      <nav className="bg-[#252842] py-7 text-center text-white">
        <div className="container mx-auto flex flex-col md:flex-row justify-around items-center">
          <a className="font-semibold  text-2xl" href="#">
            EduBridge
          </a>
<ul className="md:flex md:flex-row md:items-center md:justify-center md:gap-5 flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item} className="hover:text-red-700 transition-colors">
                <a href="">{item}</a>
              </li>
            ))}
          </ul>

          <div className="account md:flex items-center gap-6">
            <a href="#">Login</a>
            <a
              className="bg-sky-500 px-4 py-2 w-fit mx-auto flex items-center gap-1.5  rounded-md text-white "
              href="#"
            >
              Join Us <FaArrowRight />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
