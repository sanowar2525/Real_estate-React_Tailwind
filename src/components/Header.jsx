import Navbar from "./Navbar";
import { motion } from "framer-motion";

const Header = () => {
  return (
    <header
      id="Header"
      className="relative min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden"
      style={{ backgroundImage: "url('/header_img.png')" }}
    >
      <div className="absolute inset-0 bg-black/45" />

      <div className="absolute top-0 left-0 w-full z-20">
        <Navbar />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-10 lg:px-32 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-4xl pt-24 text-4xl font-semibold leading-tight sm:text-5xl md:text-7xl lg:text-[82px]"
        >
          Explore homes that fit your dreams
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
        >
          <a
            href="#Project"
            className="w-full max-w-44 rounded border border-white px-8 py-3 text-center transition hover:bg-white hover:text-gray-900 sm:w-auto"
          >
            Project
          </a>

          <a
            href="#Contact"
            className="w-full max-w-44 rounded bg-blue-600 px-8 py-3 text-center transition hover:bg-blue-700 sm:w-auto"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
