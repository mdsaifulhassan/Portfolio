import { useEffect, useState } from 'react'
import { Link, Route, Routes, useParams } from 'react-router'
import {
  FaBootstrap,
  FaCss3Alt,
  FaFacebookF,
  FaGithub,
  FaHtml5,
  FaJs,
  FaLinkedinIn,
  FaNodeJs,
  FaReact,
} from 'react-icons/fa'
import { SiExpress, SiFirebase, SiMongodb, SiNetlify, SiTailwindcss } from 'react-icons/si'
import { FiArrowLeft, FiExternalLink, FiMail, FiMapPin, FiMenu, FiPhone } from 'react-icons/fi'
import navLinks from './data/nav.json'
import profile from './data/profile.json'
import about from './data/about.json'
import skills from './data/skills.json'
import education from './data/education.json'
import experience from './data/experience.json'
import projects from './data/projects.json'
import './App.css'

const iconMap = {
  bootstrap: FaBootstrap,
  css: FaCss3Alt,
  daisyui: FaBootstrap,
  express: SiExpress,
  facebook: FaFacebookF,
  firebase: SiFirebase,
  github: FaGithub,
  html: FaHtml5,
  javascript: FaJs,
  linkedin: FaLinkedinIn,
  mongodb: SiMongodb,
  netlify: SiNetlify,
  node: FaNodeJs,
  react: FaReact,
  tailwind: SiTailwindcss,
}

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function AnimatedCursor() {
  const [point, setPoint] = useState({ x: -100, y: -100 })

  useEffect(() => {
    const move = (event) => setPoint({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <>
      <span className="cursor-dot" style={{ left: point.x, top: point.y }} />
      <span className="cursor-ring" style={{ left: point.x, top: point.y }} />
    </>
  )
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children }) {
  return (
    <Tag className={`reveal ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

function Navbar() {
  return (
    <div className="navbar sticky top-0 z-50 border-b border-slate-200 bg-white/90 px-4 shadow-sm backdrop-blur lg:px-10">
      <div className="navbar-start">
        <Link to="/" className="text-xl font-extrabold tracking-wide text-slate-900">
          {profile.brand}<span className="text-emerald-500">.</span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-1 px-1 text-sm font-semibold text-slate-600">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link to="/" onClick={() => setTimeout(() => scrollToSection(link.id), 0)} className="nav-link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="navbar-end gap-2">
        <Link
          to="/"
          onClick={() => setTimeout(() => scrollToSection('contact'), 0)}
          className="btn btn-sm bg-slate-900 text-white hover:bg-emerald-500"
        >
          Hire Me
        </Link>
        <div className="dropdown dropdown-end lg:hidden">
          <button className="btn btn-ghost btn-square" aria-label="Open navigation">
            <FiMenu className="text-xl" />
          </button>
          <ul className="menu dropdown-content z-50 mt-3 w-52 rounded-box bg-white p-2 shadow-xl">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link to="/" onClick={() => setTimeout(() => scrollToSection(link.id), 0)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-500">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-slate-600">{children}</p>}
    </Reveal>
  )
}

function Hero() {
  return (
    <section id="home" className="section-pad hero-bg overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="mb-4 inline-flex rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-600 shadow-sm">
            {profile.designation}
          </p>
          <h1 className="text-4xl font-black leading-tight text-slate-950 md:text-6xl">
            Hi, I am <span className="text-emerald-500">{profile.name}</span>
            <br />
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.resume} download className="btn bg-emerald-500 px-7 text-white hover:bg-slate-900">
              Download Resume
            </a>
            <Link
              to="/"
              onClick={() => setTimeout(() => scrollToSection('projects'), 0)}
              className="btn btn-outline border-slate-300 px-7"
            >
              View Projects
            </Link>
          </div>
          <div className="mt-8 flex gap-3">
            {profile.socials.map((social) => {
              const Icon = iconMap[social.icon] || FiExternalLink
              return (
                <a className="social-btn" href={social.url} target="_blank" rel="noreferrer" aria-label={social.name} key={social.name}>
                  <Icon />
                </a>
              )
            })}
          </div>
        </Reveal>
        <Reveal className="relative mx-auto w-full max-w-md" delay={140}>
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="portrait-frame">
            <img src={profile.photo} alt={`${profile.name} professional portrait`} className="h-[460px] w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 left-6 rounded-2xl bg-white p-4 shadow-xl">
            <p className="text-3xl font-black text-slate-900">{profile.stats[0].value}</p>
            <p className="text-sm font-semibold text-slate-500">{profile.stats[0].label}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow={about.eyebrow} title={about.title}>
          {about.subtitle}
        </SectionTitle>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="rounded-3xl bg-slate-950 p-8 text-white shadow-xl">
            <p className="text-5xl font-black text-emerald-400">{about.experienceValue}</p>
            <p className="mt-2 text-lg font-semibold">{about.experienceLabel}</p>
            <p className="mt-6 leading-8 text-slate-300">{about.journey}</p>
          </Reveal>
          <Reveal className="space-y-5 text-lg leading-8 text-slate-600" delay={120}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="grid gap-4 sm:grid-cols-3">
              {about.traits.map((item) => (
                <div key={item} className="active-card rounded-2xl border border-slate-200 p-4 font-bold text-slate-800">
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section-pad bg-slate-50">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Skills" title="Technologies I work with" />
        <div className="grid gap-7 lg:grid-cols-2">
          {skills.map((category, categoryIndex) => (
            <Reveal key={category.group} className="rounded-3xl bg-white p-6 shadow-sm" delay={categoryIndex * 120}>
              <h3 className="mb-6 text-2xl font-extrabold text-slate-900">{category.group}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {category.items.map((skill) => {
                  const Icon = iconMap[skill.icon] || FaReact
                  return (
                    <div key={skill.name} className="active-card rounded-2xl border border-slate-100 p-4">
                      <div className="flex items-center gap-3">
                        <Icon className="text-2xl text-emerald-500" />
                        <p className="font-bold text-slate-800">{skill.name}</p>
                      </div>
                      <progress className="progress progress-success mt-4" value={skill.level} max="100" />
                    </div>
                  )
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationExperience() {
  return (
    <section id="education" className="section-pad bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Education" title="Academic qualification" />
          {education.map((item) => (
            <Reveal key={item.degree} className="active-card rounded-3xl border border-slate-200 p-7 shadow-sm">
              <h3 className="text-2xl font-extrabold text-slate-900">{item.degree}</h3>
              <p className="mt-2 font-semibold text-emerald-600">{item.subject}</p>
              <p className="mt-1 text-sm font-semibold text-slate-500">{item.institute} | {item.period}</p>
              <p className="mt-4 leading-7 text-slate-600">{item.description}</p>
            </Reveal>
          ))}
        </div>
        <div id="experience">
          <SectionTitle eyebrow="Experience" title="Practical work" />
          {experience.map((item) => (
            <Reveal key={item.role} className="active-card rounded-3xl border border-slate-200 p-7 shadow-sm" delay={120}>
              <h3 className="text-2xl font-extrabold text-slate-900">{item.role}</h3>
              <p className="mt-2 font-semibold text-emerald-600">{item.company}</p>
              <p className="mt-1 text-sm font-semibold text-slate-500">{item.period}</p>
              <p className="mt-4 leading-7 text-slate-600">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="section-pad bg-slate-50">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Projects" title="Featured work" />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              as="article"
              key={project.id}
              className="active-card overflow-hidden rounded-3xl bg-white shadow-sm"
              delay={index * 120}
            >
              <img src={project.image} alt={project.name} className="h-56 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-extrabold text-slate-900">{project.name}</h3>
                <p className="mt-3 min-h-20 text-slate-600">{project.summary}</p>
                <Link to={`/projects/${project.id}`} className="btn mt-5 w-full bg-slate-900 text-white hover:bg-emerald-500">
                  View Details
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section-pad bg-white">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Contact" title="Let us build something useful" />
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-4">
            <a className="contact-row" href={`mailto:${profile.email}`}>
              <FiMail />
              <span>{profile.email}</span>
            </a>
            <a className="contact-row" href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              <FiPhone />
              <span>{profile.phone}</span>
            </a>
            <div className="contact-row">
              <FiMapPin />
              <span>{profile.location}</span>
            </div>
          </Reveal>
          <Reveal as="form" className="grid gap-4 rounded-3xl bg-slate-50 p-6" delay={120}>
            <input className="input input-bordered w-full" type="text" placeholder="Your name" />
            <input className="input input-bordered w-full" type="email" placeholder="Your email" />
            <textarea className="textarea textarea-bordered min-h-36 w-full" placeholder="Your message" />
            <button className="btn bg-emerald-500 text-white hover:bg-slate-900" type="button">
              Send Message
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <EducationExperience />
      <Projects />
      <Contact />
    </>
  )
}

function ProjectDetails() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id) || projects[0]

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-5xl">
        <Link to="/" className="btn btn-ghost mb-6">
          <FiArrowLeft /> Back Home
        </Link>
        <Reveal className="overflow-hidden rounded-3xl bg-white shadow-xl">
          <img src={project.image} alt={project.name} className="h-80 w-full object-cover" />
          <div className="p-6 md:p-10">
            <h1 className="text-4xl font-black text-slate-950">{project.name}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.stack.map((tech) => (
                <span key={tech} className="badge badge-success badge-outline p-4 font-semibold">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <DetailBlock title="Challenges" text={project.challenges} />
              <DetailBlock title="Future Plans" text={project.improvements} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={project.live} target="_blank" rel="noreferrer" className="btn bg-emerald-500 text-white hover:bg-slate-900">
                Live Link <FiExternalLink />
              </a>
              <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                Client Repository <FaGithub />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  )
}

function DetailBlock({ title, text }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">
      <h2 className="text-xl font-extrabold text-slate-900">{title}</h2>
      <p className="mt-3 leading-7 text-slate-600">{text}</p>
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-slate-950 px-5 py-8 text-center text-slate-300">
      <p className="font-semibold">{profile.name}</p>
      <p className="mt-2 text-sm">Copyright 2026. Built with React, Tailwind CSS, DaisyUI, React Icons, and React Router.</p>
    </footer>
  )
}

function App() {
  return (
    <>
      <AnimatedCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
