"use client";

import React from "react";
import Link from "next/link";
// Usamos iconos mínimos solo si es estrictamente necesario para UI móvil,
// pero el brief pide "No icons" en botones, así que mantenemos limpieza total.

export default function HomePage() {
  return (
    // Estructura base: Fondo blanco, scroll suave
    <div className="min-h-screen bg-white text-[#374151] font-sans selection:bg-[#be133e] selection:text-white scroll-smooth">
      {/* --- SECTION 1: HERO --- */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 md:pt-32 md:pb-24 text-center">
        <h1
          className="text-4xl md:text-[40px] font-extrabold leading-[1.2] text-[#00247d] mb-6"
          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
        >
          Alex Jara
          <span className="block text-3xl md:text-[32px] mt-2 font-bold opacity-90">
            English coach, investor, entrepreneur
          </span>
        </h1>

        <p className="text-[17px] leading-[1.6] text-[#374151] max-w-2xl mx-auto mb-10 font-normal">
          I help students and professionals use English to unlock better
          opportunities—higher salaries, international roles, and career growth.
          I'm also an active investor and have been building businesses since
          2019. This site is where I share what I do and how I work.
        </p>

        {/* Headshot Opcional (Según Brief) */}
        <div className="mb-10 flex justify-center">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-50 shadow-sm relative bg-gray-100">
            {/* Reemplaza '/AJimage.svg' con tu foto real si tienes una diferente */}
            <img
              src="/AJimage.svg"
              alt="Alex Jara"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none"; // Ocultar si falla
              }}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cap-section"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-br from-[#be133e] to-[#cf142b] text-white font-bold text-lg transition-transform hover:opacity-90 hover:scale-[1.02]"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            Learn about my English programs
          </a>
          <a
            href="#about-section"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-100 text-[#00247d] font-bold text-lg border border-gray-200 transition-all hover:bg-gray-200"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            Read my story
          </a>
        </div>
      </section>

      {/* --- SECTION 2: WHAT I DO --- */}
      <section className="max-w-4xl mx-auto px-6 py-20 border-t border-gray-100">
        <h2
          className="text-[32px] font-extrabold text-[#00247d] mb-4"
          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
        >
          What I do
        </h2>
        <p className="text-[17px] mb-12">I focus on three areas:</p>

        <div className="space-y-12">
          {/* Block 1 */}
          <div>
            <h3
              className="text-xl font-bold text-[#374151] mb-3"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              1. English Coaching & Career Acceleration
            </h3>
            <p className="text-[17px] leading-[1.6]">
              I run structured English training programs for students
              (TOEFL/IELTS) and professionals who need English for
              work—meetings, interviews, negotiations, international roles. My
              flagship program is the Career Accelerator Program (CAP).
            </p>
          </div>

          {/* Block 2 */}
          <div>
            <h3
              className="text-xl font-bold text-[#374151] mb-3"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              2. Investing
            </h3>
            <p className="text-[17px] leading-[1.6]">
              I invest in real estate, stocks, and other opportunities, and help
              others build wealth through disciplined strategies. Investing is
              about creating long-term leverage and financial independence.
            </p>
          </div>

          {/* Block 3 */}
          <div>
            <h3
              className="text-xl font-bold text-[#374151] mb-3"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              3. Entrepreneurship
            </h3>
            <p className="text-[17px] leading-[1.6]">
              Since 2019, I've been building businesses, testing ideas, and
              learning what works in the real world. I focus on creating value,
              solving real problems, and building systems that scale.
            </p>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: CAP (ANCHOR) --- */}
      <section id="cap-section" className="bg-gray-50 py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="text-[32px] font-extrabold text-[#00247d] mb-8"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            Career Accelerator Program (CAP)
          </h2>

          <div className="space-y-6 text-[17px] leading-[1.6] text-[#374151]">
            <p>
              CAP is my main English training program. It's for students who
              need to pass TOEFL/IELTS to graduate or apply abroad, and
              professionals who want to use English confidently at work in
              meetings, interviews, and international settings.
            </p>
            <p>
              It's not a traditional language school. It's focused, practical,
              and built around real situations: answering questions under
              pressure, explaining your experience and projects, and performing
              in high-stakes moments.
            </p>
            <p>
              Typical results: Students pass their exams and graduate on time.
              Professionals secure 10-30% immediate salary increases, with many
              doubling their income within 1-2 years.
            </p>

            <p className="text-sm text-gray-500 mt-4">
              Time commitment: 3-4 focused hours per week.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-[17px] font-medium mb-6">
              Best next step: Join the live CAP session this Saturday and see if
              this program is the right fit for your goals.
            </p>
       <a
                href="https://capalexjara.myclickfunnels.com/registro" // TU URL REAL DE CLICKFUNNELS
                target="_blank" // Opcional: Para abrir en nueva pestaña
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 rounded-full bg-gradient-to-br from-[#be133e] to-[#cf142b] text-white font-bold text-lg transition-transform hover:opacity-90 hover:scale-[1.02]"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                Join the live CAP session
              </a>
          </div>
        </div>
      </section>

      {/* --- SECTION 4: BACKGROUND/ABOUT (ANCHOR) --- */}
      <section id="about-section" className="max-w-4xl mx-auto px-6 py-24">
        <h2
          className="text-[32px] font-extrabold text-[#00247d] mb-8"
          style={{ fontFamily: "var(--font-manrope), sans-serif" }}
        >
          Background
        </h2>

        <div className="space-y-6 text-[17px] leading-[1.6] text-[#374151]">
          <p>
            I started teaching English in 2008, and over 17 years I've worked
            with students preparing for international exams and professionals at
            companies like Deloitte, PwC, KPMG, EY, and others.
          </p>
          <p>
            I'm a two-time Cambridge Certified Examiner (by invitation only, top
            5% worldwide), and I've helped clients move into roles at the IMF,
            European Central Bank, SAP, and global banks. Most of my former
            executive clients prefer to keep their participation private.
          </p>
          <p>
            In 2019, I started my entrepreneurial journey. I began investing,
            building businesses, and learning how to create value outside of a
            traditional career path. That shift changed how I think about work,
            growth, and leverage.
          </p>
          <p>
            Today, I focus on three things: helping people use English to
            increase their income and access better opportunities, building
            businesses, and investing for long-term wealth.
          </p>
        </div>
      </section>

      {/* --- SECTION 5: CONNECT --- */}
      <section className="bg-gray-50 py-24 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="text-[32px] font-extrabold text-[#00247d] mb-12"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            Let's connect
          </h2>

          <div className="space-y-12">
            {/* CTA 1 */}
            <div>
              <h3
                className="text-lg font-bold text-[#374151] mb-4"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                If you're interested in English training/CAP:
              </h3>
              <a
                href="https://capalexjara.myclickfunnels.com/registro" // TU URL REAL DE CLICKFUNNELS
                target="_blank" // Opcional: Para abrir en nueva pestaña
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 rounded-full bg-gradient-to-br from-[#be133e] to-[#cf142b] text-white font-bold text-lg transition-transform hover:opacity-90 hover:scale-[1.02]"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                Join the live CAP session
              </a>
            </div>

            {/* CTA 2 */}
            <div>
              <h3
                className="text-lg font-bold text-[#374151] mb-2"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                If you want to follow my journey:
              </h3>
              <div className="flex gap-6 text-[17px]">
                <a
                  href="#"
                  className="text-[#00247d] underline hover:text-[#be133e] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="text-[#00247d] underline hover:text-[#be133e] transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>

            {/* CTA 3 */}
            <div>
              <h3
                className="text-lg font-bold text-[#374151] mb-2"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                For consulting or partnership inquiries:
              </h3>
              <p className="text-[17px]">
                Email:{" "}
                <a
                  href="mailto:contact@coachalexjara.com"
                  className="text-[#00247d] hover:underline"
                >
                  contact@coachalexjara.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 6: FOOTER --- */}
      <footer className="bg-white py-12 text-center border-t border-gray-100">
        <div className="max-w-2xl mx-auto px-6">
          <p
            className="font-bold text-[#374151] text-sm mb-2"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            Alex Jara
          </p>
          <p className="text-xs text-gray-400 mb-4">
            Career Accelerator Program (CAP)
          </p>
          <div className="flex justify-center gap-4 text-xs text-gray-400 uppercase tracking-widest font-medium">
            <span>English</span>
            <span>Career</span>
            <span>Investing</span>
            <span>Growth</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
