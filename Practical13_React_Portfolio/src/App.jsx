import { useState } from 'react';

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'];

const projects = [
  { title: 'Snake and Ladder', desc: 'Two-player board game built with HTML, CSS and JavaScript.' },
  { title: 'Product CRUD App', desc: 'Express and MongoDB app with RESTful routing.' },
  { title: 'E-Commerce Store', desc: 'Cart, payment simulation, orders and seller panel.' }
];

function Header() {
  return (
    <header className='header'>
      <h2>My Portfolio</h2>
      <nav>
        <a href='#about'>About</a>
        <a href='#skills'>Skills</a>
        <a href='#projects'>Projects</a>
        <a href='#contact'>Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className='hero'>
      <h1>Hi, I am Your Name</h1>
      <p>Full Stack Web Developer</p>
      <a className='btn' href='#projects'>View My Work</a>
    </section>
  );
}

function About() {
  return (
    <section id='about'>
      <h2>About Me</h2>
      <p>I am a student who enjoys building web applications and learning new technologies.</p>
    </section>
  );
}

function Skills() {
  return (
    <section id='skills'>
      <h2>Skills</h2>
      <div className='tags'>
        {skills.map(s => <span key={s} className='tag'>{s}</span>)}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id='projects'>
      <h2>Projects</h2>
      <div className='cards'>
        {projects.map(p => (
          <div key={p.title} className='card'>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id='contact'>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <input name='name' placeholder='Name' value={form.name} onChange={handleChange} required />
        <input name='email' type='email' placeholder='Email' value={form.email} onChange={handleChange} required />
        <textarea name='message' placeholder='Message' value={form.message} onChange={handleChange} required />
        <button className='btn'>Send</button>
      </form>
      {sent && <p className='ok'>Thank you! Your message has been sent.</p>}
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <main>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer>Copyright 2026 Your Name</footer>
    </>
  );
}
