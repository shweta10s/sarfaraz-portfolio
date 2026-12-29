
"use client";

import { useState } from "react";
import Projects from "../components/Projects";
import Videos from "../components/Videos";
import { logos } from "../data/logos";

const results = [
  ["Hiring leads", "130 leads", "₹2.19", "₹284.85"],
  ["Creative leads", "100 leads", "₹25.95", "₹2,595.15"],
  ["SHIM, 24 August", "90 leads", "₹55.89", "₹5,030.51"],
  ["SHGC lead generation", "31 leads", "₹82.01", "₹2,542.38"],
  ["SHGC traffic", "5,296 clicks", "₹0.80", "₹4,237.29"],
  ["School students traffic", "638 clicks", "₹0.58", "₹369.22"]
];

const testimonials = [
  {
    quote: "“Sarfaraz transformed our online presence, driving measurable growth and engagement.”",
    name: "Dr. Ashish Thakur",
    image: "/images/client-36.jpg"
  },
  {
    quote: "“Their innovative approach and expert guidance have been game-changers for our brand.”",
    name: "Dr. Pushpendra Tiwari",
    image: "/images/client-37.jpg"
  },
  {
    quote: "“Sarfaraz consistently delivers results, helping us reach and exceed our marketing goals.”",
    name: "Sonali Bajaj",
    image: "/images/client-38.jpg"
  },
  {
    quote: "He has strengthened our clinic's online presence with creative, informative, and engaging posts. Great work and excellent support!",
    name: "Dr. Swati Malviya",
    image: ""
  },
  {
    quote: "Their creative work has improved our college's social media presence. Highly professional and reliable!",
    name: "SHGC Team",
    image: "/images/logo-8.jpg"
  }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Navigation */}
      <div className="navbar">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          id="main-navigation"
          className={menuOpen ? "nav-menu active" : "nav-menu"}
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#videos" onClick={closeMenu}>Videos</a>
          <a href="#results" onClick={closeMenu}>Results</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </div>

      {/* Hero Section */}
      <section id="home" className="hero">
        <span className="star s1">✧</span>
        <span className="star s2">☆</span>

        <div>
          <p className="eyebrow">
            Portfolio · Social Media Manager
          </p>

          <h1>
            Sarfaraz <em>Aalam</em>
          </h1>

          <p>
            Social Media Manager | Social Media Strategy |
            Brand Building & Content
          </p>

          <a className="btn" href="#projects">
            View my work
          </a>

          <a className="btn ghost" href="#contact">
            Hire me
          </a>

          <p>
            <a className="btn ghost" href="tel:+919340534177">
              📞 +91 93405 34177
            </a>

            <a
              className="btn ghost"
              href="mailto:sarfarazaalam732@gmail.com"
            >
              ✉ Email me
            </a>
          </p>
        </div>

        <img
          className="photo"
          src="/images/profile-1.jpg"
          alt="Sarfaraz Alam"
        />
      </section>

      {/* Client Logos */}
      <div className="loop" aria-label="Clients">
        <div className="track">
          {[...logos, ...logos].map((src, i) => (
            <img key={i} src={src} alt="Client logo" />
          ))}
        </div>
      </div>

      {/* About Section */}
      <section id="about">
        <div className="who">
          <div>
            <h2>
              Who <em>I am</em>
            </h2>

            <p className="big-q">
              I don’t just post. I build strategies that get brands noticed.
            </p>
          </div>

          <div>
            <p>
              Social Media Manager with 5+ years of agency and freelance
              experience across education, healthcare, fitness, finance
              and personal brands. I handle everything from strategy and
              content to execution and monthly reporting.
            </p>

            <p>
              I work with brands in India, the UAE and the USA, as a
              Meta Business Partner and Google Partner agency.
            </p>
          </div>
        </div>

        <div className="stats">
          <div><b>5+</b>years of experience</div>
          <div><b>30+</b>clients</div>
          <div><b>4K</b>leads in the campaigns shown</div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="services">
        <h2>
          My <em>skills</em>
        </h2>

        <div className="sg">
          <div>
            <span>01</span>
            <h3>Strategy</h3>
            <ul>
              <li>Social media strategy and planning</li>
              <li>Social media management</li>
              <li>Audience engagement and growth</li>
            </ul>
          </div>

          <div>
            <span>02</span>
            <h3>Creative</h3>
            <ul>
              <li>Graphic design</li>
              <li>Copywriting</li>
              <li>Video editing</li>
            </ul>
          </div>

          <div>
            <span>03</span>
            <h3>Performance</h3>
            <ul>
              <li>Paid advertising campaigns</li>
              <li>Analytics and performance reporting</li>
              <li>SEO and hashtag research</li>
              <li>Influencer outreach and collaboration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow">
        <h2>Workflow</h2>

        <ol className="flow">
          <li>
            <b>Phase 1</b>
            <div>
              <h3>Brainstorm</h3>
              <p>
                Explore fresh marketing ideas tailored to your brand.
              </p>
            </div>
          </li>

          <li>
            <b>Phase 2</b>
            <div>
              <h3>Planning</h3>
              <p>
                Understand your business goals, then build a plan
                that targets your audience.
              </p>
            </div>
          </li>

          <li>
            <b>Phase 3</b>
            <div>
              <h3>Teamwork</h3>
              <p>
                Combine skills and insights to create tailored strategies.
              </p>
            </div>
          </li>

          <li>
            <b>Phase 4</b>
            <div>
              <h3>Innovation</h3>
              <p>
                Use current tools, data and creative ideas to keep
                your brand ahead.
              </p>
            </div>
          </li>
        </ol>
      </section>

      {/* Projects */}
      <Projects />

      {/* Videos */}
      <Videos />

      {/* Meta Ads Results */}
      <section id="results">
        <h2>Meta ad results</h2>

        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Result</th>
                <th>Cost per result</th>
                <th>Amount spent</th>
              </tr>
            </thead>

            <tbody>
              {results.map(([campaign, result, cost, spent]) => (
                <tr key={campaign}>
                  <td>{campaign}</td>
                  <td><b>{result}</b></td>
                  <td>{cost}</td>
                  <td>{spent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Scrollable Testimonials */}
      <section id="testimonials">
        <h2>What clients say</h2>

        <div className="testimonial-scroll">
          {testimonials.map((t) => (
            <figure className="card" key={t.name}>
              <div className="star">★★★★★</div>

              <p>{t.quote}</p>

              <figcaption>
                {t.image && <img src={t.image} alt="" />}
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education">
        <h2>Education</h2>

        <ol className="time">
          <li>
            <b>2017–2021</b>
            <h3>B.Tech</h3>
            <p>Technocrats Institute of Technology</p>
          </li>

          <li>
            <b>2015–2017</b>
            <h3>Grade 12</h3>
            <p>Yaddu Bhagat Kisan Intermediate College</p>
          </li>

          <li>
            <b>2015</b>
            <h3>Grade 10</h3>
            <p>Rama Krishna High School</p>
          </li>
        </ol>
      </section>

      {/* Footer / Contact */}
      <footer id="contact">
        <h2>
          Got a project in mind? <em>Let’s talk.</em>
        </h2>

        <p>
          <a
            className="big"
            href="mailto:sarfarazaalam732@gmail.com"
          >
            sarfarazaalam732@gmail.com
          </a>
        </p>

        <p>
          <a href="tel:+919340534177">
            +91 93405 34177
          </a>
        </p>

        <p>LinkedIn: @sarfarazajmabadii</p>
      </footer>
    </>
  );
}
