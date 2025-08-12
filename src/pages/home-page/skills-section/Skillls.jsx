import React, { useEffect, useState } from "react";
import GradientBar from "../../../components/navbar/GradientBar";
import axios from "axios";
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiTailwindcss,
  SiJavascript,
  SiReact,
  SiFirebase,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiAxios,
  SiReactquery,
  SiGithub,
  SiFramer,
  SiReacthookform,
} from "react-icons/si";
const Skills = () => {
  const iconMap = {
    SiHtml5,
    SiTailwindcss,
    SiJavascript,
    SiReact,
    SiFirebase,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiAxios,
    SiReactquery,
    SiGithub,
    SiFramer,
    SiReacthookform,
  };
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios
      .get("/skills.json")
      .then((res) => {
        setSkills(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
  const allSkills = [
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "JavaScript",
    "React",
    "React-Router",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase",
    "TanStack Query",
    "Axios",
    "Git",
    "GitHub",
    "JWT",
    "RESTful APIs",
    "Chat GPT",
    "Framer Motion",
    "DaisyUI",
    "Canva",
    "React Hook Form",
    "EmailJS",
    "Rechart",
    "Netlify",
    "Vercel",
    "Vite",
  ];
  // Loading skeleton
  const SkillCardSkeleton = () => (
    <div className="border border-frame-1/15 dark:border-frame-9/15 p-4 flex gap-3 bg-frame-7/50 dark:bg-frame-3/50 rounded-xl">
      <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-md animate-pulse"></div>
      <div className="flex-1">
        <div className="h-5 w-24 bg-gray-300 dark:bg-gray-700 rounded mb-2 animate-pulse"></div>
        <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
      </div>
    </div>
  );
  return (
    <section
      id="skills"
      className="relative bg-gradient-to-br from-frame-8 to-frame-7 text-frame-2 dark:bg-gradient-to-br dark:from-frame-2 dark:to-frame-3 dark:text-frame-9 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4yIi8+Cjwvc3ZnPg==')]"></div>
      </div>
      <div className="section-styles relative z-10">
        {/* Section Header */}
        <motion.div
          className="flex flex-col items-center justify-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-frame-1 dark:text-frame-9">
            Skills & Tools
          </h1>
          <GradientBar />
          <p className="mt-4 text-lg md:text-xl text-center max-w-2xl text-frame-3 dark:text-frame-7">
            My technical arsenal for building modern, scalable web applications
          </p>
        </motion.div>
        {/* Tech Stack Cloud */}
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-8">
            Technologies and Tools That I Know
          </h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-7xl mx-auto">
            {allSkills.map((skill, index) => (
              <motion.div
                key={skill}
                className="px-6 py-3 bg-gray-300 dark:bg-gray-800/50 rounded-full font-medium cursor-default select-none
                  text-gray-900 dark:text-gray-100
                  hover:bg-gray-400 dark:hover:bg-gray-600
                  transition-colors duration-300"
                variants={itemVariants}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
        {/* Marquee Section */}
        <div className="mt-12 md:mt-16">
          <h2 className="text-xl md:text-2xl font-semibold text-center mb-6 text-frame-1 dark:text-frame-9">
            Technologies I Work With
          </h2>
          {/* Marquee Container */}
          <div className="overflow-hidden py-4">
            <motion.div
              className="flex"
              animate={{
                x: ["0%", "-100%"],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              }}
            >
              {/* First set of skills */}
              <div className="flex flex-shrink-0 px-4">
                {skills.map(({ icon, skill, color }) => {
                  const IconComponent = iconMap[icon];
                  return (
                    <div
                      key={skill}
                      className="flex flex-col items-center justify-center mx-4 w-24"
                    >
                      <div className="w-16 h-16 rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-sm border border-frame-1/20 dark:border-frame-9/20 flex items-center justify-center mb-2">
                        {IconComponent && (
                          <IconComponent color={color} size={32} />
                        )}
                      </div>
                      <span className="text-xs text-center text-frame-1 dark:text-frame-9 truncate w-full">
                        {skill}
                      </span>
                    </div>
                  );
                })}
              </div>
              {/* Duplicate set for seamless loop */}
              <div className="flex flex-shrink-0 px-4">
                {skills.map(({ icon, skill, color }) => {
                  const IconComponent = iconMap[icon];
                  return (
                    <div
                      key={`${skill}-copy`}
                      className="flex flex-col items-center justify-center mx-4 w-24"
                    >
                      <div className="w-16 h-16 rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-sm border border-frame-1/20 dark:border-frame-9/20 flex items-center justify-center mb-2">
                        {IconComponent && (
                          <IconComponent color={color} size={32} />
                        )}
                      </div>
                      <span className="text-xs text-center text-frame-1 dark:text-frame-9 truncate w-full">
                        {skill}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
          {/* Reverse Marquee */}
          <div className="overflow-hidden py-4 mt-2">
            <motion.div
              className="flex"
              animate={{
                x: ["-100%", "0%"],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 35,
                ease: "linear",
              }}
            >
              {/* First set of skills */}
              <div className="flex flex-shrink-0 px-4">
                {skills.map(({ icon, skill, color }) => {
                  const IconComponent = iconMap[icon];
                  return (
                    <div
                      key={skill}
                      className="flex flex-col items-center justify-center mx-4 w-24"
                    >
                      <div className="w-16 h-16 rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-sm border border-frame-1/20 dark:border-frame-9/20 flex items-center justify-center mb-2">
                        {IconComponent && (
                          <IconComponent color={color} size={32} />
                        )}
                      </div>
                      <span className="text-xs text-center text-frame-1 dark:text-frame-9 truncate w-full">
                        {skill}
                      </span>
                    </div>
                  );
                })}
              </div>
              {/* Duplicate set for seamless loop */}
              <div className="flex flex-shrink-0 px-4">
                {skills.map(({ icon, skill, color }) => {
                  const IconComponent = iconMap[icon];
                  return (
                    <div
                      key={`${skill}-copy`}
                      className="flex flex-col items-center justify-center mx-4 w-24"
                    >
                      <div className="w-16 h-16 rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-sm border border-frame-1/20 dark:border-frame-9/20 flex items-center justify-center mb-2">
                        {IconComponent && (
                          <IconComponent color={color} size={32} />
                        )}
                      </div>
                      <span className="text-xs text-center text-frame-1 dark:text-frame-9 truncate w-full">
                        {skill}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
        {/* Decorative elements */}
        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-24 md:w-32 bg-gradient-to-r from-transparent via-frame-3 dark:via-frame-6 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
};
export default Skills;
