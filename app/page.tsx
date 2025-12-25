"use client";

import { useEffect, useState } from "react";
import * as AOS from "aos";

import "aos/dist/aos.css";
import { motion } from "framer-motion";

export default function Home() {
  const [dark, setDark] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className={dark ? "bg-gray-900 text-white" : "bg-white text-black"}>
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-5 shadow-lg sticky top-0 bg-opacity-80 backdrop-blur z-50">
        <h1 className="text-2xl font-bold">ProSite</h1>
        <div className="space-x-5">
          <button onClick={() => setDark(!dark)} className="px-4 py-2 rounded bg-indigo-600">Toggle Mode</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-5">
        <motion.h2 initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-extrabold">
          Fully Animated Next.js Website
        </motion.h2>
        <p className="mt-4 text-lg" data-aos="fade-up">Next.js + TypeScript + AOS + Framer Motion</p>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-10 grid md:grid-cols-3 gap-10">
        {["Auth System", "Dashboard", "Animations"].map((item, i) => (
          <div key={i} data-aos="zoom-in" className="p-8 rounded-xl shadow-lg bg-indigo-600">
            <h3 className="text-xl font-bold">{item}</h3>
            <p className="mt-2">Professional feature module with smooth animations.</p>
          </div>
        ))}
      </section>

      {/* COUNTER FUNCTION */}
      <section className="py-20 text-center" data-aos="fade-up">
        <h2 className="text-4xl font-bold">Interactive Function</h2>
        <p className="mt-4">Live Counter Example</p>
        <div className="mt-6 flex justify-center gap-5">
          <button onClick={() => setCount(count + 1)} className="px-6 py-2 bg-green-600 rounded">+</button>
          <span className="text-2xl">{count}</span>
          <button onClick={() => setCount(count - 1)} className="px-6 py-2 bg-red-600 rounded">-</button>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 px-10 bg-indigo-700" data-aos="fade-up">
        <h2 className="text-4xl font-bold text-center">Contact Us</h2>
        <form className="max-w-xl mx-auto mt-10 space-y-4">
          <input className="w-full p-3 rounded text-black" placeholder="Name" />
          <input className="w-full p-3 rounded text-black" placeholder="Email" />
          <textarea className="w-full p-3 rounded text-black" placeholder="Message" />
          <button className="w-full py-3 bg-black text-white rounded">Send</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="py-5 text-center">© 2025 ProSite | Built with Next.js</footer>
    </div>
  );
}
