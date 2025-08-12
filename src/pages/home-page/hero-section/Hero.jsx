import React from "react";
import { FaRegEye } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";
import { IoMdArrowForward } from "react-icons/io";
import { MdOutlineFileDownload } from "react-icons/md";
import { motion } from "framer-motion";
import heroImg from "../../../assets/images/asif.JPG";

const Hero = () => {
  const handleClickScroll = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-frame-9 to-frame-8 text-frame-1 dark:bg-gradient-to-br dark:from-frame-1 dark:to-frame-2 dark:text-frame-9 overflow-hidden min-h-screen flex items-center"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIvPgo8cGF0aCBkPSJNMzAgMzBtMjAgME0zMCAzMG0wIDIwTTMwIDMwbTIwIDAiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjIiLz4KPC9zdmc+')]"></div>
      </div>

      {/* Soft Glow Layer */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[50%] h-[70%] bg-gradient-to-r from-frame-light-1/20 to-frame-dark-1/20 dark:from-frame-dark-1/10 dark:to-frame-light-1/10 blur-3xl rounded-full"></div>
      </div>

      {/* Content Container */}
      <div className="section-styles flex flex-col lg:flex-row justify-between items-center relative z-10 w-full max-w-[1440px] mx-auto px-4 py-20">
        {/* Left Column - Text Content */}
        <motion.div
          className="w-full lg:w-1/2 xl:w-5/12 space-y-4 lg:space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h4
            className="text-base sm:text-lg text-frame-3 dark:text-frame-6 font-semibold"
            variants={itemVariants}
          >
            Hello, I'm
          </motion.h4>

          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-frame-2 dark:text-frame-8 leading-tight"
            variants={itemVariants}
          >
            Asif{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-frame-light-1 to-frame-dark-1 dark:from-frame-dark-1 dark:to-frame-light-1">
              Azad
            </span>
          </motion.h1>

          <motion.h3
            className="text-xl sm:text-2xl md:text-3xl font-light text-frame-2 dark:text-frame-7"
            variants={itemVariants}
          >
            MERN Stack Developer
          </motion.h3>

          {/* slogan */}
          <motion.p
            className="text-center lg:text-left text-frame-2 dark:text-frame-8 text-base sm:text-lg md:text-xl max-w-xl"
            variants={itemVariants}
          >
            Crafting Interactive Web Experiences with the MERN Stack
          </motion.p>

          {/* view & resume btn */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mt-4 lg:mt-6"
            variants={itemVariants}
          >
            <motion.button
              onClick={handleClickScroll}
              className="btn-primary px-5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-center gap-2 text-sm sm:text-base"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <FaRegEye size={18} className="sm:size-5" />
              View My Work
              <IoMdArrowForward size={18} className="sm:size-5" />
            </motion.button>

            <motion.a
              href="/Asif_Azad_Resume.pdf"
              download="Asif_Azad_Resume.pdf"
              className="btn-outline px-5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-center gap-2 text-sm sm:text-base"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <MdOutlineFileDownload size={18} className="sm:size-5" />
              Download Resume
            </motion.a>
          </motion.div>

          {/* message & location */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-4 lg:mt-6 text-frame-3 dark:text-frame-5 text-sm sm:text-base"
            variants={itemVariants}
          >
            <p className="flex items-center gap-2">
              <motion.span
                animate={{ color: ["#0a7e5f", "#22c55e", "#0a7e5f"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                className="text-green-500"
              >
                <GoDotFill />
              </motion.span>
              Available for freelance work
            </p>
            <div className="hidden sm:block h-5 border-r border-frame-2 dark:border-frame-8"></div>
            <p>Based in Dhaka, Bangladesh</p>
          </motion.div>
        </motion.div>

        {/* Right Column - Profile Image */}
        <motion.div
          className="w-full lg:w-1/2 xl:w-5/12 flex justify-center mt-10 lg:mt-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <div className="relative">
            {/* Image Frame */}
            <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-full overflow-hidden border-4 border-frame-2 dark:border-frame-8 shadow-xl relative z-10">
              <img
                src={heroImg}
                alt="Asif Azad"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative Elements */}
            <motion.div
              className="absolute -inset-3 sm:-inset-4 rounded-full border-2 border-frame-light-1/50 dark:border-frame-dark-1/50"
              animate={{
                scale: [1, 1.03, 1],
                rotate: [0, 1, 0, -1, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                repeatType: "loop",
              }}
            ></motion.div>

            <motion.div
              className="absolute -inset-6 sm:-inset-8 rounded-full border border-frame-light-1/30 dark:border-frame-dark-1/30"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, -1, 0, 1, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: "loop",
              }}
            ></motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
      >
        <p className="uppercase text-frame-2 dark:text-frame-7 text-xs mb-1 sm:mb-2">
          Scroll
        </p>
        <div className="h-10 sm:h-12 w-[1px] bg-gradient-to-b from-frame-1 to-frame-9 dark:from-frame-9 dark:to-frame-1"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
