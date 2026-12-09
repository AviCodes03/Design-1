import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, Menu, X, GraduationCap,
  Award, Users, BookOpen, Lightbulb, Quote,
  Mail, MapPin, Phone, ChevronDown
} from 'lucide-react'
import './App.css'

const navLinks = [
  ['About', '#about'],
  ['Journey', '#journey'],
  ['Leadership', '#leadership'],
  ['Achievements', '#achievements'],
  ['Institution', '#institution'],
  ['Contact', '#contact'],
]

const journeyMilestones = [
  [
    '2005',
    'Entered Academic Research',
    'Began doctoral and applied computing research, focusing on algorithmic problem-solving and foundational computer science inquiry.',
  ],
  [
    '2009',
    'Joined Higher Education Faculty',
    'Transitioned into full-time university teaching, mentoring undergraduate engineering cohorts and designing laboratory-driven coursework.',
  ],
  [
    '2013',
    'Led Academic Development Initiatives',
    'Spearheaded outcome-based curriculum reforms, interdisciplinary project studios, and early faculty mentoring workshops.',
  ],
  [
    '2017',
    'Became Department Head',
    'Guided department-wide research expansion, industry-academia collaborations, and student innovation cells.',
  ],
  [
    '2021',
    'Advanced Institutional Leadership',
    'Directed institutional accreditation strategy, quality assurance frameworks, and cross-departmental research programmes.',
  ],
  [
    '2026',
    'Principal and Academic Strategist',
    'Leading Aarohan College of Engineering & Research in Pune with a focus on future-ready technical education and research mentorship.',
  ],
]

const leadershipPillars = [
  [
    BookOpen,
    'Research-Driven Learning',
    'Embedding inquiry, scholarly rigour, and real-world experimentation into every classroom so students learn to question, build, and discover.',
  ],
  [
    Users,
    'Student-Centred Leadership',
    'Designing academic pathways, mentorship ecosystems, and inclusive campus initiatives that nurture each learner’s distinct potential.',
  ],
  [
    Lightbulb,
    'Innovation Through Collaboration',
    'Bridging departments, faculty researchers, and engineering communities to co-create solutions with lasting societal relevance.',
  ],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-mark">RK</span>
          <span>
            DR. ROHAN KULKARNI
            <small>PRINCIPAL · AAROHAN COLLEGE</small>
          </span>
        </a>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(([name, link]) => (
            <a key={name} href={link} onClick={() => setMenuOpen(false)}>
              {name}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
            Let&apos;s Connect <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span /> PRINCIPAL · EDUCATION STRATEGIST · RESEARCH MENTOR
          </div>
          <h1>
            Leading Education.
            <br />
            <em>Creating Possibilities.</em>
          </h1>
          <p className="hero-description">
            Dedicated to advancing academic excellence, nurturing innovative thinkers
            and creating opportunities that prepare students for tomorrow.
          </p>
          <div className="hero-actions">
            <a href="#about" className="primary-btn">
              Explore Profile <ArrowRight size={17} />
            </a>
            <a href="#contact" className="text-btn">
              Demo Contact Info <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <strong>
                21<span>+</span>
              </strong>
              <small>Years Experience (Demo)</small>
            </div>
            <div>
              <strong>
                6,000<span>+</span>
              </strong>
              <small>Students Guided (Demo)</small>
            </div>
            <div>
              <strong>
                35<span>+</span>
              </strong>
              <small>Academic Initiatives (Demo)</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src="/images/hero.jpg"
              alt="Fictional academic principal Dr. Rohan Kulkarni portrait"
            />
          </div>
          <div className="hero-image-label">
            <GraduationCap size={23} />
            <span>
              AAROHAN COLLEGE · PUNE
              <small>Fictional demonstration profile</small>
            </span>
          </div>
          <div className="hero-number">01 / 07</div>
        </div>
        <a href="#about" className="scroll-hint">
          <span /> SCROLL TO EXPLORE <ChevronDown size={15} />
        </a>
      </section>

      <section className="intro-strip">
        <span>PH.D. IN COMPUTER SCIENCE</span>
        <i>✳</i>
        <span>21+ YEARS ACADEMIC EXPERIENCE</span>
        <i>✳</i>
        <span>AAROHAN COLLEGE · PUNE</span>
        <i>✳</i>
        <span>FICTIONAL DEMONSTRATION CONTENT</span>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <span className="eyebrow">01 — ABOUT THE PRINCIPAL · FICTIONAL PROFILE</span>
          <h2>
            The Person Behind
            <br />
            the <em>Vision.</em>
          </h2>
        </div>
        <div className="about-grid">
          <div className="about-image">
            <img
              src="/images/about.jpg"
              alt="Fictional portrait of Dr. Rohan Kulkarni in an academic office"
            />
            <span className="image-caption">DR. ROHAN KULKARNI · FICTIONAL DEMO</span>
          </div>
          <div className="about-copy">
            <h3>
              Academic leadership begins with curiosity, rigour, and an unwavering
              belief in every student&apos;s capacity to grow.
            </h3>
            <p>
              Dr. Rohan Kulkarni is a fictional academic leader serving as Principal
              at Aarohan College of Engineering &amp; Research in Pune, Maharashtra.
              Trained in computer science, his academic journey spans more than 21 years
              of teaching, scholarly research, curriculum strategy, and institutional
              governance.
            </p>
            <p>
              His research interests centre on distributed computing, applied machine
              intelligence, and modern engineering pedagogy. Throughout his career, he
              has championed collaborative research mentoring, faculty empowerment, and
              holistic student development that pairs technical depth with ethical
              responsibility.
            </p>
            <p className="demo-note">
              Note: This biography and all accompanying credentials represent fictional
              demonstration content created for portfolio preview purposes.
            </p>
            <div className="qualification">
              <GraduationCap />
              <span>
                Ph.D. in Computer Science · 21+ Years Experience
                <small>
                  Principal | Education Strategist | Research Mentor (Fictional Profile)
                </small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="journey-section section" id="journey">
        <div className="section-heading">
          <span className="eyebrow">02 — PROFESSIONAL JOURNEY</span>
          <h2>
            Two decades of
            <br />
            academic <em>purpose.</em>
          </h2>
        </div>
        <div className="timeline">
          {journeyMilestones.map(([year, title, description]) => (
            <motion.div
              className="timeline-item"
              key={year}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="timeline-year">{year}</span>
              <span className="timeline-dot" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="leadership-section section" id="leadership">
        <div className="section-heading">
          <span className="eyebrow">03 — LEADERSHIP PHILOSOPHY</span>
          <h2>
            The Philosophy
            <br />
            of <em>Progress.</em>
          </h2>
        </div>
        <div className="leadership-grid">
          {leadershipPillars.map(([Icon, title, description], i) => {
            const CardIcon = Icon as typeof Lightbulb
            return (
              <motion.div
                className="leadership-card"
                key={title as string}
                whileHover={{ y: -8 }}
              >
                <span className="card-number">0{i + 1}</span>
                <CardIcon size={30} strokeWidth={1.5} />
                <h3>{title as string}</h3>
                <p>{description as string}</p>
                <ArrowUpRight className="card-arrow" />
              </motion.div>
            )
          })}
        </div>
        <div className="quote-block">
          <Quote size={35} />
          <blockquote>
            &ldquo;When research curiosity meets compassionate mentorship, an
            institution does more than award degrees—it shapes lifelong builders of
            knowledge.&rdquo;
          </blockquote>
          <span>— DR. ROHAN KULKARNI · FICTIONAL DEMONSTRATION PROFILE</span>
        </div>
      </section>

      <section className="achievement-section section" id="achievements">
        <div className="section-heading">
          <span className="eyebrow">04 — MILESTONES &amp; IMPACT</span>
          <h2>
            Turning Vision
            <br />
            Into <em>Impact.</em>
          </h2>
          <p className="demo-note">
            All figures below are fictional, illustrative statistics created strictly
            for this demonstration portfolio.
          </p>
        </div>
        <div className="achievement-grid">
          <div className="achievement-card dark">
            <Award />
            <strong>
              21<span>+</span>
            </strong>
            <p>Years of Experience (Illustrative)</p>
          </div>
          <div className="achievement-card">
            <BookOpen />
            <strong>
              35<span>+</span>
            </strong>
            <p>Academic Initiatives (Illustrative)</p>
          </div>
          <div className="achievement-card">
            <Users />
            <strong>
              6,000<span>+</span>
            </strong>
            <p>Students Guided (Illustrative)</p>
          </div>
          <div className="achievement-card gold">
            <GraduationCap />
            <strong>
              50<span>+</span>
            </strong>
            <p>Faculty Development Programmes (Illustrative)</p>
          </div>
        </div>
      </section>

      <section className="institution-section section" id="institution">
        <div className="institution-image">
          <img
            src="/images/campus.jpg"
            alt="Fictional campus of Aarohan College of Engineering and Research in Pune"
          />
          <span>AAROHAN COLLEGE OF ENGINEERING &amp; RESEARCH · PUNE</span>
        </div>
        <div className="institution-copy">
          <span className="eyebrow">05 — THE INSTITUTION · FICTIONAL DEMO</span>
          <h2>
            An Institution Built
            <br />
            for <em>Tomorrow.</em>
          </h2>
          <p>
            Aarohan College of Engineering &amp; Research is a fictional Pune-based
            engineering institution conceived around rigorous technical education,
            applied research, entrepreneurial innovation, and holistic student
            development.
          </p>
          <p>
            Through modern laboratories, interdisciplinary faculty mentorship, and
            industry-aligned academic initiatives, the campus is designed to empower
            aspiring engineers to solve complex regional and global challenges.
          </p>
          <div className="institution-location">
            <MapPin /> Pune, Maharashtra, India · Fictional Institution Profile
          </div>
          <a href="#gallery" className="primary-btn">
            Explore Campus Moments <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="gallery-section section" id="gallery">
        <div className="section-heading">
          <span className="eyebrow">06 — ACADEMIC GALLERY · ILLUSTRATIVE</span>
          <h2>
            A Glimpse Into
            <br />
            Academic <em>Leadership.</em>
          </h2>
        </div>
        <div className="gallery-grid">
          <img
            src="/images/event.jpg"
            alt="Fictional academic conference and faculty interaction session"
          />
          <div className="gallery-caption">
            <span>01 / CONFERENCES &amp; FACULTY INTERACTIONS</span>
            <h3>Academic conferences, keynote dialogues &amp; faculty roundtables.</h3>
          </div>
          <img
            src="/images/campus.jpg"
            alt="Fictional campus activities and collaborative student spaces"
          />
          <div className="gallery-caption">
            <span>02 / CAMPUS ACTIVITIES &amp; INNOVATION</span>
            <h3>Campus activities, student research showcases &amp; mentorship forums.</h3>
          </div>
          <div className="gallery-placeholder">
            <GraduationCap size={42} />
            <span>
              ACADEMIC CONFERENCES · FACULTY INTERACTIONS · CAMPUS ACTIVITIES ·
              FICTIONAL DEMO GALLERY
            </span>
          </div>
        </div>
      </section>

      <section className="contact-section section" id="contact">
        <span className="eyebrow">07 — CONTACT · FICTIONAL DEMO INFORMATION</span>
        <h2>
          Let&apos;s Build Something
          <br />
          <em>Meaningful.</em>
        </h2>
        <p>
          For academic collaborations, research mentorship dialogues, or institutional
          initiatives at Aarohan College of Engineering &amp; Research (all details
          below are fictional demonstration placeholders).
        </p>
        <a href="mailto:principal.demo@aarohan-example.invalid" className="primary-btn">
          Send Demo Inquiry <ArrowUpRight size={17} />
        </a>
        <div className="contact-details">
          <span>
            <Mail /> principal.demo@aarohan-example.invalid (Demo)
          </span>
          <span>
            <Phone /> +91 20 0000 2026 (Demo)
          </span>
          <span>
            <MapPin /> Aarohan College Campus, Pune, Maharashtra, India (Demo)
          </span>
        </div>
      </section>

      <footer>
        <span>
          © Copyright Dr. Rohan Kulkarni, Aarohan College of Engineering &amp; Research. All rights reserved.
        </span>
        <span>
          Developed by{' '}
          <a
            href="https://dypcoeiincubationcentre.com/index.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--gold)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            DYPCOEI Incubation Centre
          </a>
        </span>
      </footer>
      <div className="demo-banner">
        FICTIONAL DEMO PORTFOLIO · ILLUSTRATIVE CONTENT ONLY
      </div>
    </main>
  )
}

export default App
