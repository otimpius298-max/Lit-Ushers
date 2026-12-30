import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navigation(props) {
  const [open, setOpen] = useState(false);
  const links = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact Us", href: "/contact" },
  ];

  function linkClass({ isActive }) {
    return isActive
      ? "text-amber-200 font-semibold"
      : "text-white font-medium hover:text-amber-200";
  }

  return (
    <header className="top-0 sticky z-50 bg-indigo-950 shadow-sm">
      <div className=" max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <NavLink to="/" className="text-2xl font-bold text-white">
          <div className="flex gap-4">
            <img
              className="w-10 h-10 rounded-full"
              src="/images/2.png"
              alt="LIT USHERS"
            />
            <p className="font-semibold">LIT USHERS</p>
          </div>
        </NavLink>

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

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/bookAppointment"
            className="hover:bg-white hover:text-indigo-950 border-2 border-amber-200 text-white px-4 py-2 rounded-md font-medium"
          >
            Book Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden border border-gray-300 rounded px-3 py-1 text-white"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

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
