import { NavLink } from "react-router-dom";

export default function Footer(props) {
  const linkStyle = "text-gray-300 hover:text-purple-400";

  return (
    <footer className="bg-indigo-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Lit Ushers</h2>
          <p className="text-gray-300 mb-4">
            We are a premier ushering service dedicated to creating seamless,
            professional experiences at events of all sizes.
          </p>
          <div className="flex gap-4 text-2xl">
            <i className="fa-brands fa-twitter hover:text-purple-400 cursor-pointer"></i>
            <i className="fa-brands fa-facebook hover:text-purple-400 cursor-pointer"></i>
            <i className="fa-brands fa-tiktok hover:text-purple-400 cursor-pointer"></i>
            <i className="fa-brands fa-square-instagram hover:text-purple-400 cursor-pointer"></i>
          </div>
        </div>

        {/* Quick links */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold mb-2">Quick Links</h2>
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/about" className={linkStyle}>About</NavLink>
          <NavLink to="services" className={linkStyle}>Services</NavLink>
          <NavLink to="/contact" className={linkStyle}>Contact Us</NavLink>
          <NavLink to="/testimonials" className={linkStyle}>Testimonials</NavLink>
          <NavLink to="/booAppointment" className={linkStyle}>Book Us</NavLink>
        </div>

        {/* Connect */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold mb-2">Connect</h2>
          <NavLink to="/contact" className={linkStyle}>Contact Us</NavLink>
          <p className="text-gray-300">
            <i className="fa-solid fa-location-dot mr-2"></i>Kampala, Uganda
          </p>
          <p className="text-gray-300">
            <i className="fa-solid fa-phone mr-2"></i>+256 760 487 847
          </p>
          <p className="text-gray-300">
            <i className="fa-solid fa-envelope mr-2"></i>litushers@gmail.com
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-indigo-800 text-center text-gray-400 py-4">
        © {new Date().getFullYear()} Lit Ushers. All rights reserved.
      </div>
    </footer>
  );
}