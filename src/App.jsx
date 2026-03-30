import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Projects from './Projects';

const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.01 2.01 0 0 0 3.2 5.05 2.01 2.01 0 0 0 5.25 7.1 2.01 2.01 0 0 0 7.3 5.05 2.01 2.01 0 0 0 5.25 3ZM20.44 12.62c0-3.12-1.66-4.57-3.88-4.57-1.79 0-2.59.98-3.03 1.67V8.5h-3.38V20h3.38v-6.4c0-.34.02-.68.13-.92.27-.68.9-1.38 1.95-1.38 1.37 0 1.92 1.04 1.92 2.57V20H20.44v-7.38Z" />
  </svg>
);

const GitHubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M12 .5C5.65.5.5 5.66.5 12.03c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.2-.02-2.18-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.78 2.7 1.27 3.35.97.1-.75.4-1.27.72-1.56-2.55-.29-5.24-1.29-5.24-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.19 1.19a10.9 10.9 0 0 1 5.8 0c2.22-1.5 3.18-1.19 3.18-1.19.64 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.11 0 4.45-2.7 5.44-5.27 5.72.41.36.78 1.05.78 2.11 0 1.53-.01 2.77-.01 3.15 0 .31.21.68.8.56A11.54 11.54 0 0 0 23.5 12.03C23.5 5.66 18.35.5 12 .5Z" />
  </svg>
);

const Home = () => (
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in duration-1000">
    {/* 1. Header Section */}
    <div className="md:col-span-12 bg-slate-50 border border-slate-200 p-12 rounded-[2.5rem] relative overflow-hidden group shadow-sm text-left">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-black tracking-tight leading-none mb-4 relative z-10">
        Mustapha&apos;s <span className="underline decoration-slate-300 underline-offset-8">Portfolio</span>
      </h1>
      <p className="text-lg md:text-2xl text-slate-600 font-medium relative z-10">
        <span className="text-black font-bold italic uppercase">Web Developer</span>
        <span className="mx-3 text-slate-400">|</span>
        <span className="text-black font-bold uppercase">CTO</span>
        <span className="mx-3 text-slate-400">|</span>
        <span className="text-black font-bold uppercase">Full-Stack Solutions</span>
      </p>
    </div>

    {/* 2. Professional Summary */}
    <div className="md:col-span-12 bg-white border border-slate-200 p-10 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-center group hover:border-slate-300 hover:shadow-md transition-all text-left">
      <div className="w-32 h-32 bg-orange-500 rounded-full flex-none flex items-center justify-center text-5xl shadow-xl shadow-orange-500/10 group-hover:scale-105 transition-transform">
        👨‍💻
      </div>
      <div>
        <h3 className="text-2xl md:text-3xl font-bold text-black mb-3 italic">The Professional Edge</h3>
        <p className="text-lg md:text-xl text-black leading-relaxed max-w-4xl font-medium" spellCheck={false}>
          Based in <span className="font-semibold">Stockholm</span>, I build robust web applications and scalable
          digital solutions. My background in <span className="text-black font-bold">Information Systems Design</span>{' '}
          helps me combine structure, usability, and business thinking with modern{' '}
          <span className="text-blue-600 font-bold">Full-Stack development</span>.
        </p>
      </div>
    </div>

    {/* 3. Tech Stack */}
    <div className="md:col-span-12 bg-white border border-slate-200 p-8 rounded-[2.5rem] text-left hover:border-slate-300 hover:shadow-md transition-all">
      <h3 className="text-2xl md:text-3xl font-bold text-black mb-4 italic">Tech Stack</h3>
      <div className="flex flex-wrap gap-3">
        {['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Java', 'Git', 'Vite'].map((tech) => (
          <span
            key={tech}
            className="text-sm font-bold bg-slate-100 text-black px-4 py-2 rounded-full border border-slate-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>

    {/* 4. Featured Project */}
    <div className="md:col-span-8 bg-white border border-slate-200 p-8 rounded-[2.5rem] group hover:border-blue-500 hover:shadow-md transition-all relative overflow-hidden text-left">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8 relative z-10">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-3 italic">Enterprise Java Sync</h2>
          <p className="text-lg md:text-xl text-black leading-relaxed max-w-4xl font-medium">
            A Java-based synchronization engine designed for efficient, reliable high-concurrency workflows.
          </p>
        </div>
        <Link
          to="/projects"
          className="bg-black text-white text-[12px] font-black px-6 py-4 rounded-2xl transition-all uppercase tracking-widest hover:scale-105 hover:bg-slate-800 active:scale-95 whitespace-nowrap"
        >
          Browse All Projects →
        </Link>
      </div>

      <div className="h-56 bg-slate-50 rounded-2xl flex flex-col items-center justify-center border border-slate-100 mb-6 group-hover:bg-white transition-colors">
        <div className="text-6xl mb-4 grayscale group-hover:grayscale-0 transition-all">☕</div>
        <p className="text-slate-900 font-mono text-xs tracking-widest uppercase font-black">Java Architecture</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Java SE', 'Multithreading', 'Systems Design'].map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-black bg-slate-100 text-black px-3 py-1.5 rounded-lg border border-slate-200 uppercase tracking-tight"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>

    {/* 5. Experience Timeline */}
    <div className="md:col-span-4 bg-white border border-slate-200 p-8 rounded-[2.5rem] flex flex-col hover:border-orange-500 hover:shadow-md transition-all text-left">
      <h3 className="text-2xl md:text-3xl font-bold mb-8 text-black italic">Experience</h3>
      <div className="space-y-8">
        <div className="flex gap-4">
          <div className="w-1 bg-orange-500 rounded-full h-12" />
          <div>
            <h4 className="font-black text-black leading-tight text-lg italic uppercase">CTO</h4>
            <p className="text-sm font-black text-orange-600">Folde.AI AB</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-bold">Present</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-1 bg-slate-200 rounded-full h-12" />
          <div>
            <h4 className="font-black text-black leading-tight text-lg italic uppercase">Web Developer</h4>
            <p className="text-sm font-black text-slate-500">Mathem</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-bold">2021 — 2025</p>
          </div>
        </div>
      </div>
    </div>

    {/* 6. Social Section */}
    <div className="md:col-span-12 bg-slate-50 border border-slate-200 p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 mt-6">
      <div className="text-center md:text-left">
        <h3 className="text-3xl md:text-4xl font-black mb-1 tracking-tight italic text-black">Let&apos;s Connect.</h3>
        <p className="text-lg md:text-xl text-black leading-relaxed max-w-4xl font-medium">
          Based in Stockholm and open to opportunities in web development, product, and technical leadership.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href="/Mustapha_Drammeh_CV.pdf"
          download
          className="h-14 px-8 bg-black text-white rounded-full flex items-center justify-center gap-2 text-sm font-black hover:scale-105 hover:bg-slate-800 transition-all shadow-lg whitespace-nowrap uppercase tracking-widest"
        >
          <span>Download CV</span>
        </a>

        <a
          href="https://www.linkedin.com/in/mustapha-drammeh-300915159"
          target="_blank"
          rel="noopener noreferrer"
          className="h-14 px-8 bg-black text-white rounded-full flex items-center justify-center gap-2 text-sm font-black hover:scale-105 hover:bg-slate-800 transition-all shadow-lg whitespace-nowrap uppercase tracking-widest"
        >
          <LinkedInIcon />
          <span>LinkedIn</span>
        </a>

        <a
          href="https://github.com/mustic"
          target="_blank"
          rel="noopener noreferrer"
          className="h-14 px-8 bg-black text-white rounded-full flex items-center justify-center gap-2 text-sm font-black hover:scale-105 hover:bg-slate-800 transition-all shadow-lg whitespace-nowrap uppercase tracking-widest"
        >
          <GitHubIcon />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-slate-900 p-6 md:p-12 font-sans selection:bg-orange-500/20 selection:text-black">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;