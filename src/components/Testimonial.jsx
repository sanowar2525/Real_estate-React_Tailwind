import React from "react";
import { assets, testimonialsData } from "../assets/assets";
import { motion } from "framer-motion";

const Testimonial = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="container mx-auto py-10 lg:px-32 w-full overflow-hidden"
      id="Testimonial"
    >
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-2xl font-bold sm:text-4xl mb-2 text-center"
      >
        Customer{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Testimonial
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-gray-500 max-w-80 mx-auto mb-8"
      >
        Real Stories from those Who found Home with Us
      </motion.p>

      {/* Cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="flex justify-center flex-wrap gap-8"
      >
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.4 }}
            className="max-w-85 border-amber-50 shadow-2xl rounded text-center px-8 py-12"
          >
            <motion.img
              src={testimonial.image}
              alt={testimonial.alt}
              className="rounded-full w-20 h-20 mx-auto mb-4"
              whileHover={{ scale: 1.1 }}
            />

            <h2 className="text-gray-700 text-xl font-medium">
              {testimonial.name}
            </h2>

            <p className="text-gray-500 text-sm mb-4">{testimonial.title}</p>

            <div className="flex justify-center mb-2 text-red-500">
              {Array.from({ length: testimonial.rating }, (_, i) => (
                <motion.img
                  key={i}
                  src={assets.star_icon}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                />
              ))}
            </div>

            <p className="text-gray-500">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint,
              mollitia?
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Testimonial;
