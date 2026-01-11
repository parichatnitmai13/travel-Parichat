import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-sky-400 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* ส่วนที่ 1: Logo และ Brand Title (จัดให้อยู่กลุ่มเดียวกันทางซ้าย) */}
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src="/landscape.png" 
            alt="Logo" 
            className="w-10 h-10 object-contain bg-white rounded-full p-1" 
          />
          <h1 className="text-xl font-bold tracking-wide">
            Blue Horizon Travel
          </h1>
        </Link>

        {/* ส่วนที่ 2: Navigation Menu (อยู่ทางขวา) */}
        <ul className="flex space-x-8 items-center">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition duration-300 hover:text-yellow-200 ${
                  isActive ? "text-yellow-300 font-bold border-b-2 border-yellow-300" : ""
                }`
              }
            >
              หน้าหลัก
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/tours"
              className={({ isActive }) =>
                `transition duration-300 hover:text-yellow-200 ${
                  isActive ? "text-yellow-300 font-bold border-b-2 border-yellow-300" : ""
                }`
              }
            >
              แพคเกจทัวร์
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/tips"
              className={({ isActive }) =>
                `transition duration-300 hover:text-yellow-200 ${
                  isActive ? "text-yellow-300 font-bold border-b-2 border-yellow-300" : ""
                }`
              }
            >
              เคล็ดลับการท่องเที่ยว
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `transition duration-300 hover:text-yellow-200 ${
                  isActive ? "text-yellow-300 font-bold border-b-2 border-yellow-300" : ""
                }`
              }
            >
              ติดต่อเรา
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;