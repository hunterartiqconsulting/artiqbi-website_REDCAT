import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/ArtiqLogo2.png";
import { supabase } from "../lib/supabaseClient";

function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user ?? null);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-[#0a1f44] text-white shadow-lg z-50">
      <div className="w-full px-12 py-5 flex items-center justify-between">
        {/* LEFT: Logo + Main Nav */}
        <div className="flex items-center space-x-12">
          {/* Logo */}
          <NavLink to="/">
            <img
              src={logo}
              alt="Artiq BI Logo"
              className="h-18 md:h-20 w-auto transition-transform duration-300 hover:scale-105"
            />
          </NavLink>

          {/* Links */}
          <nav className="flex space-x-8 text-lg relative">
            {/* Home */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative transition group ${
                  isActive ? "text-blue-300" : "text-white hover:text-blue-300"
                }`
              }
            >
              Home
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-300 transition-all group-hover:w-full"></span>
            </NavLink>

            {/* Plans (no dropdown) */}
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `relative transition group ${
                  isActive ? "text-blue-300" : "text-white hover:text-blue-300"
                }`
              }
            >
              Plans
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-300 transition-all group-hover:w-full"></span>
            </NavLink>

            {/* About */}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative transition group ${
                  isActive ? "text-blue-300" : "text-white hover:text-blue-300"
                }`
              }
            >
              About
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-300 transition-all group-hover:w-full"></span>
            </NavLink>

            {/* Contact */}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `relative transition group ${
                  isActive ? "text-blue-300" : "text-white hover:text-blue-300"
                }`
              }
            >
              Contact
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-300 transition-all group-hover:w-full"></span>
            </NavLink>
          </nav>
        </div>

        {/* RIGHT: Auth Controls */}
        <div className="flex items-center">
          {user ? (
            <>
              <NavLink
                to="/admin/dashboard"
                className={({ isActive }) =>
                  `relative transition group mr-6 ${
                    isActive ? "text-blue-300" : "text-white hover:text-blue-300"
                  }`
                }
              >
                Dashboard
                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-300 transition-all group-hover:w-full"></span>
              </NavLink>

              <button
                onClick={handleLogout}
                className="text-white hover:text-red-400 transition font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `relative transition group font-medium ${
                  isActive ? "text-blue-300" : "text-white hover:text-blue-300"
                }`
              }
            >
              Admin Login
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-300 transition-all group-hover:w-full"></span>
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
