"use client";

import { useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");

  const navItems = [
    { id: "about", label: "About Me" },
    { id: "career", label: "Career" },
    { id: "goals", label: "Goals & Portfolio" },
    { id: "projects", label: "My Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#050816e6] px-6 py-4 backdrop-blur">
        <div className="text-lg font-semibold tracking-wide">Yash Patel</div>

        <div className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`rounded-full px-3 py-1 text-sm transition ${
                activeSection === item.id
                  ? "bg-blue-500 text-slate-900 font-semibold shadow"
                  : "hover:bg-white/10"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main className="mx-auto max-w-4xl px-6 py-10 space-y-12">
        {activeSection === "about" && <AboutSection />}
        {activeSection === "career" && <CareerSection />}
        {activeSection === "goals" && <GoalsSection />}
        {activeSection === "projects" && <ProjectsSection />}
        {activeSection === "contact" && <ContactSection />}
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

/* ================== SECTION WRAPPER ================== */

function SectionWrapper({ title, children }) {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight text-slate-50">
        {title}
      </h1>
      <div className="h-0.5 w-16 bg-gradient-to-r from-blue-500 to-cyan-400" />
      <div className="space-y-3 text-slate-200">{children}</div>
    </section>
  );
}

/* ABOUT ME */
function AboutSection() {
  return (
    <SectionWrapper title="About Me">
      <p className="leading-relaxed">
        I am a Computer Science student at York University with a passion for
        technology, problem–solving, and community leadership. My work spans
        software development, business analysis, academic research, and student
        leadership across organizations such as goeasy, Google Developer
        Student Club, IBM, and York University.
      </p>
      <p className="leading-relaxed">
        This e-portfolio was created for my course to showcase my education,
        experience, goals, and projects. It highlights how my coursework,
        professional roles, and extracurricular activities connect to my
        longer-term career in the tech industry.
      </p>
    </SectionWrapper>
  );
}

/* CAREER: EDUCATION + EXPERIENCE */
function CareerSection() {
  return (
    <SectionWrapper title="Career: Education & Experience">
      <h2 className="text-xl font-semibold text-slate-50">Education</h2>
      <ul className="ml-5 list-disc space-y-1 text-slate-200">
        <li>
          <span className="font-medium">
            York University – Lassonde School of Engineering
          </span>{" "}
          · BSc Honours, Computer Science (2023 – Present)
        </li>
        <li>
          <span className="font-medium">Parul University</span> · Diploma in
          Computer Engineering (2020 – 2023)
        </li>
        <li>
          <span className="font-medium">Rosary High School</span> · 2008 – 2020
        </li>
      </ul>

      <h2 className="mt-6 text-xl font-semibold text-slate-50">
        Professional & Leadership Experience
      </h2>
      <ul className="ml-5 list-disc space-y-2 text-slate-200">
        <li>
          <span className="font-medium">Business Analyst – goeasy Ltd.</span> ·
          Supporting enterprise projects through requirements gathering,
          documentation, and process-flow design.
        </li>
        <li>
          <span className="font-medium">
            Tech & Community Lead – Google Developer Student Club (GDSC) YorkU
          </span>{" "}
          · Leading technical workshops and community events for student
          developers.
        </li>
        <li>
          <span className="font-medium">IBM Ambassador</span> · Promoting IBM
          technologies and encouraging student engagement with cloud and AI
          tools.
        </li>
        <li>
          <span className="font-medium">
            Website Developer & Social Media Assistant – York University
          </span>{" "}
          · Building and maintaining departmental websites and digital content.
        </li>
        <li>
          <span className="font-medium">
            Student Ambassador – BLACKBOX.AI
          </span>{" "}
          · Supporting awareness of modern AI tools and student engagement in
          emerging technologies.
        </li>
        <li>
          <span className="font-medium">Software Developer – Makrx</span> ·
          Contributed to web development, product updates, and digital media.
        </li>
      </ul>
    </SectionWrapper>
  );
}

/* GOALS + WORK PORTFOLIO */
function GoalsSection() {
  return (
    <SectionWrapper title="Goals & Work Portfolio">
      <p className="leading-relaxed">
        This section connects my education and experience to my future plans. It
        also summarizes key pieces of work that represent my growing portfolio
        as a student in Computer Science.
      </p>

      <h2 className="text-xl font-semibold text-slate-50">Short-Term Goals</h2>
      <ul className="ml-5 list-disc space-y-1 text-slate-200">
        <li>
          Strengthen my skills in software development using React, Next.js,
          Java, and Python.
        </li>
        <li>
          Build a stronger portfolio of technical and academic projects that
          link directly to course learning outcomes.
        </li>
        <li>
          Gain more professional experience through co-op and internship
          opportunities.
        </li>
        <li>
          Continue leading technical workshops and peer learning through GDSC
          and ambassador roles.
        </li>
      </ul>

      <h2 className="mt-4 text-xl font-semibold text-slate-50">
        Long-Term Goals
      </h2>
      <ul className="ml-5 list-disc space-y-1 text-slate-200">
        <li>
          Work as a software engineer or technical product manager in the tech
          industry.
        </li>
        <li>Lead diverse technical teams and mentor newer developers.</li>
        <li>
          Contribute to or build products that solve real-world problems using
          data, automation, and thoughtful design.
        </li>
      </ul>

      <h2 className="mt-4 text-xl font-semibold text-slate-50">
        Work Portfolio Highlights
      </h2>
      <ul className="ml-5 list-disc space-y-1 text-slate-200">
        <li>
          Salesforce business analysis workflows and documentation completed
          during my Business Analyst role.
        </li>
        <li>
          Web pages and digital content developed for York University
          departments.
        </li>
        <li>
          Technical workshops and events delivered as Tech & Community Lead for
          Google Developer Student Club.
        </li>
        <li>
          Data visualization and time-series analysis projects built in Python.
        </li>
        <li>
          Object-oriented Java applications demonstrating core OOP principles.
        </li>
      </ul>
    </SectionWrapper>
  );
}

/* PROJECTS + COURSE WORK */
function ProjectsSection() {
  return (
    <SectionWrapper title="My Projects & Course Work">
      <p className="leading-relaxed">
        Below are selected personal and course-based projects that demonstrate
        my learning in programming, analysis, and communication.
      </p>

      <h2 className="text-xl font-semibold text-slate-50">
        Course Projects / Papers
      </h2>
      <ul className="ml-5 list-disc space-y-2 text-slate-200">
        <li>
          <span className="font-medium">
            Prime Energy Drink Marketing Strategy (ENTR 3400)
          </span>{" "}
          – Completed a full market analysis and promotional strategy for the
          Canadian market, including segmentation, positioning, and branding.
        </li>
        <li>
          <span className="font-medium">
            iQMetrix Case Study – Team “Challengers”
          </span>{" "}
          – Worked with a team to analyze retail challenges and propose
          technology-driven customer experience improvements.
        </li>
        <li>
          <span className="font-medium">
            Python Time-Series & Data Visualization Project
          </span>{" "}
          – Used Python libraries to clean data, create visualizations, and
          interpret trends for a final written report.
        </li>
        <li>
          <span className="font-medium">Advanced OOP Java Application</span> –
          Designed and implemented a modular Java system applying inheritance,
          interfaces, and encapsulation.
        </li>
      </ul>

      <h2 className="mt-4 text-xl font-semibold text-slate-50">
        Personal / Technical Projects
      </h2>
      <ul className="ml-5 list-disc space-y-2 text-slate-200">
        <li>
          <span className="font-medium">Next.js Portfolio Website</span> – This
          e-portfolio, created with Next.js and Tailwind CSS, to present my
          academic and professional journey.
        </li>
        <li>
          <span className="font-medium">Workshop Materials for GDSC</span> –
          Slide decks and demo projects used to teach GitHub basics, React, and
          other developer tools to students.
        </li>
      </ul>
    </SectionWrapper>
  );
}

/* CONTACT */
function ContactSection() {
  return (
    <SectionWrapper title="Contact">
      <p className="leading-relaxed">
        I am open to feedback on this e-portfolio and to conversations about
        internships, co-op roles, and collaborative projects.
      </p>
      <ul className="ml-5 list-disc space-y-1 text-slate-200">
        <li>Email: yashpatel3842@gmail.com</li>
        <li>Location: Toronto, Canada</li>
        <li>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/yash-patel-35449a226/"
            target="_blank"
            className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
          >
            linkedin.com/in/yash-patel-35449a226
          </a>
        </li>
      </ul>
    </SectionWrapper>
  );
}

/* FOOTER */
function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 py-8 text-center text-slate-400">
      <p className="text-sm">
        © {new Date().getFullYear()} Yash Patel — Portfolio Project for Course
        Submission.
      </p>
      <p className="mt-2 text-xs text-slate-500">
        Built with Next.js & Tailwind CSS
      </p>
    </footer>
  );
}
