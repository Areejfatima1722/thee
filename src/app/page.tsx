"use client";

import { motion } from "framer-motion";

export default function Home() {

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="bg-linear-to-br from-purple-600 via-pink-500 to-blue-500 text-white">

      {/* HEADER */}
      <header className="fixed top-0 w-full flex justify-between p-5 backdrop-blur-md bg-white/10 z-50">
        <h1 className="font-bold text-xl">ModernUI</h1>

        <nav className="space-x-6">
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("contact")}>Contact</button>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center pt-20">

        <motion.h1
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold"
        >
          Next Gen UI ✨
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-white/80"
        >
          Scroll Animations + Glass UI + Smooth Navigation
        </motion.p>

        <motion.img
          src="/img.jpg"
          className="mt-10 w-64 rounded-2xl shadow-xl"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />

      </section>

      {/* ABOUT */}
      <section id="about" className="min-h-screen p-10 flex items-center">

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="backdrop-blur-lg bg-white/20 p-10 rounded-2xl border border-white/30"
        >
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="mt-3 text-white/80">
            I build modern websites using Next.js, TypeScript and animations.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-6">
            {[1,2,3].map((i) => (
              <div key={i} className="bg-white/10 p-4 rounded-xl">
                web development, UI developer, next.js  {}
              </div>
            ))}
          </div>
        </motion.div>

      </section>

      {/* CONTACT */}
      <section id="contact" className="min-h-screen flex flex-col justify-center items-center">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="backdrop-blur-lg bg-white/20 p-10 rounded-2xl w-96 border border-white/30"
        >
          <h2 className="text-2xl font-bold text-center">Contact</h2>

          <input
            placeholder="Your Email"
            className="w-full mt-5 p-3 rounded-lg bg-white/20 placeholder-white/70 outline-none"
          />

          <textarea
            placeholder="Message"
            className="w-full mt-3 p-3 rounded-lg bg-white/20 placeholder-white/70 outline-none"
          />

          <button className="mt-4 w-full py-3 bg-linear-to-r from-pink-500 to-purple-500 rounded-lg hover:scale-105 transition">
            Send 🚀
          </button>
        </motion.div>

      </section>

      {/* FOOTER */}
      <footer className="text-center p-6 bg-black/30">
        © 2026 Modern UI
      </footer>

    </main>
  );
}