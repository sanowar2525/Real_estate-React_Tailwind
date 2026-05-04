import { motion } from "framer-motion";
import { assets } from "../assets/assets";

// animation variants
const containerVariant = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const zoomIn = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

const About = () => {
  return (
    <motion.div
      variants={containerVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="flex items-center flex-col justify-center container
      mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden"
      id="About"
    >
      {/* Heading */}
      <motion.h1
        variants={fadeUp}
        className="text-2xl sm:text-4xl font-bold mb-2"
      >
        About{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Our Brand
        </span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        className="text-gray-500 max-w-80 text-center mb-8"
      >
        Passionate About Properties, Dedicated to our Vision
      </motion.p>

      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-20">
        {/* Image Animation */}
        <motion.img
          variants={zoomIn}
          src={assets.brand_img}
          alt=""
          className="w-full sm:w-1/2 max-w-lg rounded-xl shadow-lg"
        />

        {/* Content */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col items-center md:items-start mt-10 text-gray-600"
        >
          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28">
            {[
              { num: "10+", text: "Year of Experience" },
              { num: "12+", text: "Project Completed" },
              { num: "20+", text: "Mn.Sq.Ft.Delivered" },
              { num: "25+", text: "Ongoing Project" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ scale: 1.1 }}
              >
                <p className="text-4xl font-medium text-gray-800">{item.num}</p>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Description */}
          <motion.p variants={fadeUp} className="my-4 max-w-full">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Alias hic
            vero non ad. Quis, odit sunt? Quod placeat voluptatem quo.
          </motion.p>

          {/* Button */}
          <motion.button
            variants={fadeUp}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white py-2 px-8 rounded hover:bg-blue-800 cursor-pointer"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;
