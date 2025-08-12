import React from "react";
import GradientBar from "../../../components/navbar/GradientBar";
import { motion } from "framer-motion";

const About = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="relative bg-gradient-to-br from-frame-8 to-frame-7 text-frame-2 dark:bg-gradient-to-br dark:from-frame-2 dark:to-frame-3 dark:text-frame-9"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-frame-light-1/10 dark:bg-frame-dark-1/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-frame-light-1/10 dark:bg-frame-dark-1/10 rounded-full blur-3xl"></div>

      <div className="section-styles relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-frame-1 dark:text-frame-9">
            About Me
          </h1>
          <div className="flex justify-center">
            <GradientBar />
          </div>
        </motion.div>

        {/* Custom Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="bg-frame-8 dark:bg-frame-2 rounded-2xl p-8 shadow-lg dark:shadow-black/50"
        >
          <>
            <motion.p
              className="text-lg md:text-xl text-frame-1 dark:text-frame-9 leading-relaxed mb-6"
              variants={itemVariants}
            >
              Hi, I’m <span className="font-semibold">Asif Azad</span> — a
              passionate MERN Stack Developer and a final-year BA (History)
              student with an unshakable curiosity for building things that live
              on the web. My programming journey started with the basics of HTML
              and CSS, but what began as a simple interest quickly turned into a
              full-fledged obsession with creating modern, functional, and
              visually appealing web applications.
            </motion.p>
            <motion.p
              className="text-lg md:text-xl text-frame-1 dark:text-frame-9 leading-relaxed mb-6"
              variants={itemVariants}
            >
              Over time, I mastered tools and technologies like{" "}
              <b>
                JavaScript, React, Node.js, Express, MongoDB, Firebase, and
                Tailwind CSS,
              </b>{" "}
              and I’ve built projects ranging from clean, minimal CRUD apps to
              complex, interactive platforms inspired by Reddit, Quora, and
              Coursera. I enjoy challenges that push me to think critically,
              solve problems creatively, and deliver clean, scalable solutions.
            </motion.p>
            <motion.p
              className="text-lg md:text-xl text-frame-1 dark:text-frame-9 leading-relaxed mb-6"
              variants={itemVariants}
            >
              The kind of work I enjoy most is <b>full-stack development</b>{" "}
              where I can bring together functionality and design — crafting
              applications that don’t just work, but feel smooth, intuitive, and
              engaging. I thrive in projects that combine creativity with
              logical problem-solving, whether that’s architecting backend APIs
              or fine-tuning the last pixel of a responsive UI.
            </motion.p>
            <motion.p
              className="text-lg md:text-xl text-frame-1 dark:text-frame-9 leading-relaxed mb-6"
              variants={itemVariants}
            >
              When I’m not coding, you’ll probably find me <b>watching football</b>,
              experimenting with <b>graphic design with Canva</b>, reading something
              thought-provoking, or hitting the gym to work out. I believe these
              hobbies keep my mind sharp, my creativity alive, and my energy
              balanced.
            </motion.p>
            <motion.p
              className="text-lg md:text-xl text-frame-1 dark:text-frame-9 leading-relaxed mb-6"
              variants={itemVariants}
            >
              At my core, I’m someone who loves learning, sharing knowledge, and
              building things that make a real difference — whether it’s for a
              single user or a global audience. My goal is to continue growing
              as a developer while creating digital experiences that are both
              impactful and memorable.
            </motion.p>
          </>
        </motion.div>

        {/* Decorative divider */}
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

export default About;
