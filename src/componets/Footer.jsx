import { FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 py-8 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <p className="text-slate-400">
          © 2026 Suraj Kumar Singh. All Rights Reserved.
        </p>

        <a
          href="#home"
          className="mt-5 md:mt-0 w-12 h-12 rounded-full bg-cyan-500 text-black flex items-center justify-center hover:scale-110 transition"
        >
          <FaArrowUp />
        </a>

      </div>

    </footer>
  );
};

export default Footer;