import { HiLogout, HiOutlineUser, HiSun } from "react-icons/hi";
import { Link } from "react-router-dom";
import DarkModeToggle from "../darkmode/DarkModeToggle";

function Header() {
  return (
    <div className="bg-secondary-0 py-4 px-8 border-b border-secondary-200">
      <div
        className={`container xl:max-w-screen-lg flex items-center justify-end gap-x-8 
        }`}
      >
        <ul className="flex gap-x-4 items-center">
          <li className="flex">
            <Link to="dashboard">
              <HiOutlineUser className="w-5 h-5 text-primary-900" />
            </Link>
          </li>
          <li className="flex">
            <DarkModeToggle />{" "}
          </li>
          <li className="flex">
            <HiLogout />
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Header;
