import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navigation(props) {
  const [open, setOpen] = useState(false);
  const links = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    {name:"Services", href:"/services"},
    { name: "Gallery", href: "/gallery" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contct Us", href: "/contact" },
  ];

  function linkClass({ isActive }) {
    return isActive
      ? ("text-amber-200 font-semibold")
      : "text-white font-medium hover:text-amber-200";
  }

  return (
    <header className="top-0 sticky z-50 bg-purple-600 shadow-sm">
      <div className=" max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Brand */}
        <NavLink to="/" className="text-2xl font-bold text-white">
          LIT USHERS
        </NavLink>

        {/* Links (desktop) */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              end={link.href === "/"}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Actions (desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/bookAppointment"
            className="hover:bg-white hover:text-purple-600 border-2 border-white text-white px-4 py-2 rounded-md font-medium"
          >
            Book Now
          </Link>
        </div>

        {/* Menu button (phones) */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden border border-gray-300 rounded px-3 py-1 text-gray-700"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Menu (phones) */}
      {open && (
        <div className="md:hidden border-t border-gray-200 px-4 py-3 flex flex-col gap-3">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              end={link.href === "/"}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/bookAppointment"
            onClick={() => setOpen(false)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-center font-medium"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
