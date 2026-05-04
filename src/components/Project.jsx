import { useState, useEffect } from "react";
import { assets, projectsData } from "../assets/assets";
import { motion } from "framer-motion";

const Project = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardToShow, setCardToShow] = useState(4);

  useEffect(() => {
    const updateCardToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardToShow(4);
      } else if (window.innerWidth >= 640) {
        setCardToShow(2);
      } else {
        setCardToShow(1);
      }
    };

    updateCardToShow();
    window.addEventListener("resize", updateCardToShow);
    return () => window.removeEventListener("resize", updateCardToShow);
  }, []);

  const nextProject = () => {
    setCurrentIndex((prev) => {
      if (prev >= projectsData.length - cardToShow) return 0;
      return prev + 1;
    });
  };

  const prevProject = () => {
    setCurrentIndex((prev) => {
      if (prev <= 0) return projectsData.length - cardToShow;
      return prev - 1;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="container mx-auto py-4 px-6 pt-20 md:px-20 lg:px-32 w-full overflow-hidden"
      id="Project"
    >
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-2xl sm:text-4xl font-bold mb-2 text-center"
      >
        Project{" "}
        <span className="underline underline-offset-4 font-light decoration-1">
          Completed
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-80 mx-auto text-center text-gray-500 mb-8"
      >
        Crafting Spaces, Building Legacies - Explore our Portfolio
      </motion.p>

      {/* Buttons */}
      <div className="flex justify-end items-center mb-8">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevProject}
          className="p-3 bg-gray-200 rounded mr-2 cursor-pointer"
        >
          <img src={assets.left_arrow} alt="Previous" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextProject}
          className="p-3 bg-gray-200 rounded cursor-pointer"
        >
          <img src={assets.right_arrow} alt="Next" />
        </motion.button>
      </div>

      {/* Slider */}
      <div className="overflow-hidden">
        <motion.div
          animate={{
            x: `-${currentIndex * (100 / cardToShow)}%`,
          }}
          transition={{ type: "spring", stiffness: 80 }}
          className="flex gap-6"
        >
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative w-full sm:w-1/2 lg:w-1/4 shrink-0"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto mb-14 rounded"
              />

              <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md">
                  <h2 className="font-semibold text-gray-600">
                    {project.title}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {project.price} <span>| </span>
                    {project.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Project;
