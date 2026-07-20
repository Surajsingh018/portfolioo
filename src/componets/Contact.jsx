import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-slate-400 mt-6">
            Have a project or internship opportunity? Let's connect.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left */}

          <div>

            <h3 className="text-3xl font-bold mb-8">
              Let's Build Something Amazing 🚀
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-xl" />
                <span>surajkumarsingh3773299@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-400 text-xl" />
                <span>+91 8797222663</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-xl" />
                <span>India</span>
              </div>

            </div>

            <div className="flex gap-5 mt-10">

              <a href="https://github.com/Surajsingh018" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition">
                <FaGithub />
              </a>

              <a href="https://www.linkedin.com/in/suraj-kumar-singh-a64775225/" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition">
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Right */}

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none focus:border-cyan-400"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none focus:border-cyan-400"
            />

            <textarea
              rows="6"
              placeholder="Message"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none focus:border-cyan-400"
            ></textarea>

            <button
              className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl text-black font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;