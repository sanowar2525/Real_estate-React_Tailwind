import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const navLinks = [
  { label: "Home", href: "#Header" },
  { label: "About", href: "#About" },
  { label: "Project", href: "#Project" },
  { label: "Testimonial", href: "#Testimonial" },
];

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    document.body.style.overflow =
      showMobileMenu || showSignup ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobileMenu, showSignup]);

  const openSignup = () => {
    setShowMobileMenu(false);
    setShowSignup(true);
  };

  const closeSignup = () => {
    setShowSignup(false);
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSignup = (event) => {
    event.preventDefault();

    const { name, email, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const user = {
      name: name.trim(),
      email: email.trim(),
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("signedUpUser", JSON.stringify(user));

    toast.success("Sign up successful");
    closeSignup();
  };

  return (
    <>
      <nav className="absolute top-0 left-0 w-full z-10">
        <div className="container mx-auto flex justify-between items-center px-6 py-4 md:px-20 lg:px-32">
          <a href="#Header" aria-label="Go to home">
            <img src={assets.logo} alt="Logo" />
          </a>

          <ul className="hidden md:flex gap-7 text-white">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="cursor-pointer hover:text-gray-300 uppercase transition"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={openSignup}
            className="hidden md:block bg-white px-6 py-2 rounded-full transition hover:bg-blue-600 hover:text-white"
          >
            Sign Up
          </button>

          <button
            type="button"
            onClick={() => setShowMobileMenu(true)}
            className="md:hidden"
            aria-label="Open menu"
          >
            <img src={assets.menu_icon} alt="" className="w-7" />
          </button>
        </div>

        <div
          className={`md:hidden fixed inset-0 z-20 bg-white transition-transform duration-300 ${
            showMobileMenu ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-end p-6">
            <button
              type="button"
              onClick={() => setShowMobileMenu(false)}
              aria-label="Close menu"
            >
              <img src={assets.cross_icon} alt="" className="w-6" />
            </button>
          </div>

          <ul className="flex flex-col items-center mt-5 px-5 text-lg font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  onClick={() => setShowMobileMenu(false)}
                  href={link.href}
                  className="px-4 py-2 rounded-full inline-block"
                >
                  {link.label}
                </a>
              </li>
            ))}

            <li>
              <button
                type="button"
                onClick={openSignup}
                className="mt-4 bg-blue-600 text-white px-8 py-3 rounded-full"
              >
                Sign Up
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {showSignup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-semibold text-gray-900">
                Create Account
              </h2>

              <button
                type="button"
                onClick={closeSignup}
                className="text-2xl leading-none text-gray-500 hover:text-gray-900"
                aria-label="Close sign up"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="mt-2 w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="mt-2 w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="mt-2 w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
