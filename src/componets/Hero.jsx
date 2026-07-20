import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiMongodb, SiJavascript } from "react-icons/si";

const floating = (duration) => ({
  animate: {
    y: [0, -15, 0],
  },
  transition: {
    duration,
    repeat: Infinity,
    ease: "easeInOut",
  },
});

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950 text-white flex items-center"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-violet-500/20 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-400 text-lg mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            Suraj Kumar
            <br />
            Singh
          </h1>

          <div className="mt-5 text-2xl font-semibold text-cyan-400 h-10">
            <TypeAnimation
              sequence={[
                "MERN Stack Developer",
                2000,
                "React Developer",
                2000,
                "Backend Developer",
                2000,
                "Full Stack Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 text-slate-400 text-lg leading-8 max-w-xl">
            Passionate MERN Stack Developer who builds responsive,
            scalable and user-friendly web applications using
            React, Node.js, Express and MongoDB.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-cyan-500 text-slate-900 font-semibold hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all duration-300"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-7 py-3 rounded-full border border-cyan-500 hover:bg-cyan-500 hover:text-slate-900 hover:scale-105 transition-all duration-300"
            >
              Download Resume
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-10">

            <a
              href="https://github.com/Surajsingh018"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:text-slate-900 hover:scale-110 transition-all"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/suraj-kumar-singh-a64775225/"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:text-slate-900 hover:scale-110 transition-all"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href="surajkumarsingh3773299@gmail.com"
              className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:text-slate-900 hover:scale-110 transition-all"
            >
              <FaEnvelope size={22} />
            </a>

          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{
            opacity: 1,
            x: 0,
            y: [0, -15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative flex justify-center"
        >
          {/* Image Glow */}
          <div className="absolute inset-0 flex justify-center items-center">
            <div className="w-72 h-72 rounded-full bg-cyan-400 blur-3xl opacity-30"></div>
          </div>

          {/* Profile */}
          <img
            src="/images/profile.png"
            alt="Suraj Kumar Singh"
            className="relative w-72 h-72 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.5)] z-10"
          />

          {/* Floating Icons */}

          <motion.div
            {...floating(3)}
            className="absolute top-0 left-12"
          >
            <FaReact className="text-cyan-400 text-5xl" />
          </motion.div>

          <motion.div
            {...floating(4)}
            className="absolute bottom-8 left-0"
          >
            <FaNodeJs className="text-green-500 text-5xl" />
          </motion.div>

          <motion.div
            {...floating(5)}
            className="absolute top-20 right-0"
          >
            <SiMongodb className="text-green-400 text-5xl" />
          </motion.div>

          <motion.div
            {...floating(6)}
            className="absolute bottom-2 right-10"
          >
            <SiJavascript className="text-yellow-400 text-5xl" />
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;