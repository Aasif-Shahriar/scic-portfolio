
import React from "react";
import { motion } from "framer-motion";
import { BsLightningCharge } from "react-icons/bs";
import { FaLaptop } from "react-icons/fa";
import { GoDatabase } from "react-icons/go";
import { IoCode } from "react-icons/io5";

const AboutCard = ({ icon, skill, info }) => {
  // Map icon names to actual components
  const iconComponents = {
    IoCode: <IoCode />,
    GoDatabase: <GoDatabase />,
    FaLaptop: <FaLaptop />,
    BsLightningCharge: <BsLightningCharge />,
  };

  const cardVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.03,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      className="h-full p-5 md:p-6 rounded-2xl bg-white/10 dark:bg-black/10 backdrop-blur-sm border border-frame-1/20 dark:border-frame-9/20 shadow-lg hover:shadow-xl transition-all duration-300"
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-frame-light-1/20 to-frame-dark-1/20 dark:from-frame-dark-1/20 dark:to-frame-light-1/20 flex items-center justify-center text-frame-1 dark:text-frame-9 shadow-md">
          <span className="text-xl md:text-2xl">{iconComponents[icon]}</span>
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-semibold text-frame-1 dark:text-frame-9 mb-2">
            {skill}
          </h3>
          <p className="text-sm md:text-base text-frame-3 dark:text-frame-7 leading-relaxed">
            {info}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutCard;
