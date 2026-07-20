import { motion } from "framer-motion";
import { FaBriefcase, FaCheckCircle } from "react-icons/fa";

const experiences = [
  {
    id: 1,
    role: "React Developer",
    company: "3FiTech Pvt. Ltd.",
    location: "NX One, Noida, Uttar Pradesh",
    duration: "July 2025 - Nov 2025",
    description:
      "Worked as a React Developer, building and maintaining modern web applications. Developed responsive and reusable React components, integrated REST APIs, and collaborated with cross-functional teams to deliver high-quality user experiences.",
    achievements: [
      "Developed responsive and reusable React components.",
      "Integrated REST APIs for real-time data handling.",
      "Improved UI performance using React Hooks and optimization techniques.",
    ],
  },
  {
    id: 2,
    role: "Web Developer Intern",
    company: "Finality Ventures Private Limited",
    location: "Remote",
    duration: "Jan 2025 - Mar 2025",
    description:
      "Worked as a Web Developer Intern focusing on React.js and Node.js projects. Collaborated with senior developers while learning industry best practices for scalable web applications.",
    achievements: [
      "Built 3 key product features from scratch.",
      "Followed testing and code quality best practices.",
      "Worked with React.js, Node.js, REST APIs, and Git.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-slate-950 py-24 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Work <span className="text-cyan-400">Experience</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
            My professional journey in frontend development, building modern web
            applications with React and the MERN stack.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l-2 border-cyan-500 ml-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="relative mb-16 ml-10"
            >
              {/* Timeline Icon */}
              <div className="absolute -left-[58px] top-2 w-11 h-11 rounded-full bg-cyan-500 flex items-center justify-center text-slate-900 shadow-lg">
                <FaBriefcase />
              </div>

              {/* Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] transition-all duration-300">
                <span className="text-cyan-400 font-medium">
                  {exp.duration}
                </span>

                <h3 className="text-2xl font-bold mt-2">{exp.role}</h3>

                <div className="mt-2 text-slate-400">
                  <span className="font-medium text-white">{exp.company}</span>

                  <span className="mx-2">•</span>

                  <span>{exp.location}</span>
                </div>

                <p className="mt-5 text-slate-400 leading-8">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div className="mt-6">
                  <h4 className="text-lg font-semibold mb-4 text-cyan-400">
                    Key Achievements
                  </h4>

                  <ul className="space-y-3">
                    {exp.achievements.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-slate-300"
                      >
                        <FaCheckCircle className="text-cyan-400 mt-1" />

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
