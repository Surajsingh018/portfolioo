import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const stats = [
  { number: "10+", label: "Projects" },
  { number: "1+", label: "Years Learning" },
  { number: "MERN", label: "Tech Stack" },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">

              <div className="absolute inset-0 rounded-3xl bg-cyan-500 blur-3xl opacity-20"></div>

              <img
                src="/images/profile.png"
                alt="Suraj Kumar Singh"
                className="relative w-80 rounded-3xl border border-cyan-500"
              />

            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            <h3 className="text-3xl font-bold mb-5">
              MERN Stack Developer
            </h3>

            <p className="text-slate-400 leading-8">
              I'm Suraj Kumar Singh, a passionate MERN Stack Developer
              who enjoys building responsive, scalable, and user-friendly
              web applications. I enjoy learning modern technologies,
              solving real-world problems, and continuously improving my
              development skills through hands-on projects.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-8">

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>Responsive Websites</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>REST API Development</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>MongoDB Database</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>Modern UI Design</span>
              </div>

            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-block mt-10 px-7 py-3 rounded-full bg-cyan-500 text-slate-900 font-semibold hover:scale-105 transition"
            >
              Download Resume
            </a>

          </motion.div>

        </div>

        {/* Stats */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">

          {stats.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .5 }}
              viewport={{ once: true }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center hover:border-cyan-400 transition"
            >
              <h3 className="text-5xl font-bold text-cyan-400">
                {item.number}
              </h3>

              <p className="mt-3 text-slate-400">
                {item.label}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default About;