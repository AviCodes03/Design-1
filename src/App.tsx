import { type MouseEvent, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import {
  ArrowRight, ArrowUp, ArrowUpRight, Menu, X, GraduationCap,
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
] as const

const observedSectionIds = [
  'about',
  'journey',
  'leadership',
  'achievements',
  'institution',
  'contact',
] as const

const easeOutEditorial = [0.22, 1, 0.36, 1] as const
const sectionViewport = { once: true, amount: 0.18 } as const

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
  const [activeSection, setActiveSection] = useState<string>('')
  const [showBackToTop, setShowBackToTop] = useState(false)

  const shouldReduceMotion = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })
  const progressScaleX = shouldReduceMotion ? scrollYProgress : smoothProgress

  const intersectingIdsRef = useRef<Set<string>>(new Set())

  const resolveActiveSection = () => {
    const doc = document.documentElement
    const atBottom =
      window.innerHeight + window.scrollY >= doc.scrollHeight - 24
    if (atBottom) {
      setActiveSection('contact')
      return
    }

    if (window.scrollY < 140) {
      setActiveSection('')
      return
    }

    const active = observedSectionIds.filter((id) =>
      intersectingIdsRef.current.has(id)
    )
    if (active.length > 0) {
      setActiveSection(active[active.length - 1])
    }
  }

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 400
    setShowBackToTop((prev) => (prev !== shouldShow ? shouldShow : prev))

    if (latest < 140) {
      setActiveSection((prev) => (prev !== '' ? '' : prev))
      return
    }

    const doc = document.documentElement
    if (window.innerHeight + latest >= doc.scrollHeight - 24) {
      setActiveSection((prev) => (prev !== 'contact' ? 'contact' : prev))
    }
  })

  useEffect(() => {
    const elements = observedSectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const intersectingIds = intersectingIdsRef.current

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingIds.add(entry.target.id)
          } else {
            intersectingIds.delete(entry.target.id)
          }
        }
        resolveActiveSection()
      },
      {
        rootMargin: '-96px 0px -55% 0px',
        threshold: 0,
      }
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => {
      observer.disconnect()
      intersectingIds.clear()
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth > 820) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false)
    if (!href.startsWith('#')) return

    const targetId = href.slice(1)
    const target = document.getElementById(targetId)
    if (!target) return

    event.preventDefault()
    target.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    window.history.replaceState(null, '', href)
    setActiveSection(targetId)
  }

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progressScaleX }}
        aria-hidden="true"
      />
      <main>
        <nav className="navbar" aria-label="Primary navigation">
          <a
            href="#"
            className="brand"
            onClick={(e) => {
              e.preventDefault()
              setMenuOpen(false)
              setActiveSection('')
              handleBackToTop()
            }}
          >
            <span className="brand-mark">RK</span>
            <span>
              DR. ROHAN KULKARNI
              <small>PRINCIPAL · AAROHAN COLLEGE</small>
            </span>
          </a>

          <div id="primary-nav" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navLinks.map(([name, link]) => {
              const sectionId = link.slice(1)
              const isActive = activeSection === sectionId
              return (
                <a
                  key={name}
                  href={link}
                  className={isActive ? 'active' : undefined}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, link)}
                >
                  {name}
                </a>
              )
            })}
            <a
              href="#contact"
              className="nav-cta"
              onClick={(e) => handleNavClick(e, '#contact')}
            >
              Let&apos;s Connect <ArrowUpRight size={16} />
            </a>
          </div>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        <section className="hero">
          <div className="hero-content">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeOutEditorial }}
            >
              <span /> PRINCIPAL · EDUCATION STRATEGIST · RESEARCH MENTOR
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: easeOutEditorial }}
            >
              Leading Education.
              <br />
              <em>Creating Possibilities.</em>
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: easeOutEditorial }}
            >
              Dedicated to advancing academic excellence, nurturing innovative thinkers
              and creating opportunities that prepare students for tomorrow.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: easeOutEditorial }}
            >
              <a
                href="#about"
                className="primary-btn"
                onClick={(e) => handleNavClick(e, '#about')}
              >
                Explore Profile <ArrowRight size={17} />
              </a>
              <a
                href="#contact"
                className="text-btn"
                onClick={(e) => handleNavClick(e, '#contact')}
              >
                Demo Contact Info <ArrowUpRight size={16} />
              </a>
            </motion.div>
            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: easeOutEditorial }}
            >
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
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18, ease: easeOutEditorial }}
          >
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
          </motion.div>
          <a
            href="#about"
            className="scroll-hint"
            onClick={(e) => handleNavClick(e, '#about')}
          >
            <span /> SCROLL TO EXPLORE <ChevronDown size={15} />
          </a>
        </section>

        <section className="intro-strip">
          <span>PH.D. IN COMPUTER SCIENCE</span>
          <i aria-hidden="true">✳</i>
          <span>21+ YEARS ACADEMIC EXPERIENCE</span>
          <i aria-hidden="true">✳</i>
          <span>AAROHAN COLLEGE · PUNE</span>
          <i aria-hidden="true">✳</i>
          <span>FICTIONAL DEMONSTRATION CONTENT</span>
        </section>

        <section className="section about-section" id="about">
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.55, ease: easeOutEditorial }}
          >
            <span className="eyebrow">01 — ABOUT THE PRINCIPAL · FICTIONAL PROFILE</span>
            <h2>
              The Person Behind
              <br />
              the <em>Vision.</em>
            </h2>
          </motion.div>
          <div className="about-grid">
            <motion.div
              className="about-image"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.65, ease: easeOutEditorial }}
            >
              <img
                src="/images/about.jpg"
                alt="Fictional portrait of Dr. Rohan Kulkarni in an academic office"
              />
              <span className="image-caption">DR. ROHAN KULKARNI · FICTIONAL DEMO</span>
            </motion.div>
            <motion.div
              className="about-copy"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.65, delay: 0.12, ease: easeOutEditorial }}
            >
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
            </motion.div>
          </div>
        </section>

        <section className="journey-section section" id="journey">
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.55, ease: easeOutEditorial }}
          >
            <span className="eyebrow">02 — PROFESSIONAL JOURNEY</span>
            <h2>
              Two decades of
              <br />
              academic <em>purpose.</em>
            </h2>
          </motion.div>
          <div className="timeline">
            {journeyMilestones.map(([year, title, description], index) => (
              <motion.div
                className="timeline-item"
                key={year}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.08, 0.35),
                  ease: easeOutEditorial,
                }}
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
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.55, ease: easeOutEditorial }}
          >
            <span className="eyebrow">03 — LEADERSHIP PHILOSOPHY</span>
            <h2>
              The Philosophy
              <br />
              of <em>Progress.</em>
            </h2>
          </motion.div>
          <div className="leadership-grid">
            {leadershipPillars.map(([Icon, title, description], i) => {
              const CardIcon = Icon as typeof Lightbulb
              return (
                <motion.div
                  className="leadership-card"
                  key={title as string}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={sectionViewport}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.12,
                    ease: easeOutEditorial,
                  }}
                  whileHover={{ y: -5, transition: { duration: 0.25 } }}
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
          <motion.div
            className="quote-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutEditorial }}
          >
            <Quote size={35} />
            <blockquote>
              &ldquo;When research curiosity meets compassionate mentorship, an
              institution does more than award degrees—it shapes lifelong builders of
              knowledge.&rdquo;
            </blockquote>
            <span>— DR. ROHAN KULKARNI · FICTIONAL DEMONSTRATION PROFILE</span>
          </motion.div>
        </section>

        <section className="achievement-section section" id="achievements">
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.55, ease: easeOutEditorial }}
          >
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
          </motion.div>
          <div className="achievement-grid">
            <motion.div
              className="achievement-card dark"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.55, delay: 0, ease: easeOutEditorial }}
            >
              <Award />
              <strong>
                21<span>+</span>
              </strong>
              <p>Years of Experience (Illustrative)</p>
            </motion.div>
            <motion.div
              className="achievement-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.55, delay: 0.08, ease: easeOutEditorial }}
            >
              <BookOpen />
              <strong>
                35<span>+</span>
              </strong>
              <p>Academic Initiatives (Illustrative)</p>
            </motion.div>
            <motion.div
              className="achievement-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.55, delay: 0.16, ease: easeOutEditorial }}
            >
              <Users />
              <strong>
                6,000<span>+</span>
              </strong>
              <p>Students Guided (Illustrative)</p>
            </motion.div>
            <motion.div
              className="achievement-card gold"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.55, delay: 0.24, ease: easeOutEditorial }}
            >
              <GraduationCap />
              <strong>
                50<span>+</span>
              </strong>
              <p>Faculty Development Programmes (Illustrative)</p>
            </motion.div>
          </div>
        </section>

        <section className="institution-section section" id="institution">
          <motion.div
            className="institution-image"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.65, ease: easeOutEditorial }}
          >
            <img
              src="/images/campus.jpg"
              alt="Fictional campus of Aarohan College of Engineering and Research in Pune"
            />
            <span>AAROHAN COLLEGE OF ENGINEERING &amp; RESEARCH · PUNE</span>
          </motion.div>
          <motion.div
            className="institution-copy"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.65, delay: 0.12, ease: easeOutEditorial }}
          >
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
            <a
              href="#gallery"
              className="primary-btn"
              onClick={(e) => handleNavClick(e, '#gallery')}
            >
              Explore Campus Moments <ArrowRight size={17} />
            </a>
          </motion.div>
        </section>

        <section className="gallery-section section" id="gallery">
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.55, ease: easeOutEditorial }}
          >
            <span className="eyebrow">06 — ACADEMIC GALLERY · ILLUSTRATIVE</span>
            <h2>
              A Glimpse Into
              <br />
              Academic <em>Leadership.</em>
            </h2>
          </motion.div>
          <div className="gallery-grid">
            <motion.img
              src="/images/event.jpg"
              alt="Fictional academic conference and faculty interaction session"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={sectionViewport}
              transition={{ duration: 0.65, ease: easeOutEditorial }}
            />
            <motion.div
              className="gallery-caption"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.55, delay: 0.1, ease: easeOutEditorial }}
            >
              <span>01 / CONFERENCES &amp; FACULTY INTERACTIONS</span>
              <h3>Academic conferences, keynote dialogues &amp; faculty roundtables.</h3>
            </motion.div>
            <motion.img
              src="/images/campus.jpg"
              alt="Fictional campus activities and collaborative student spaces"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={sectionViewport}
              transition={{ duration: 0.65, delay: 0.08, ease: easeOutEditorial }}
            />
            <motion.div
              className="gallery-caption"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.55, delay: 0.16, ease: easeOutEditorial }}
            >
              <span>02 / CAMPUS ACTIVITIES &amp; INNOVATION</span>
              <h3>Campus activities, student research showcases &amp; mentorship forums.</h3>
            </motion.div>
            <motion.div
              className="gallery-placeholder"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ duration: 0.55, delay: 0.12, ease: easeOutEditorial }}
            >
              <GraduationCap size={42} />
              <span>
                ACADEMIC CONFERENCES · FACULTY INTERACTIONS · CAMPUS ACTIVITIES ·
                FICTIONAL DEMO GALLERY
              </span>
            </motion.div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <span className="eyebrow">07 — CONTACT · FICTIONAL DEMO INFORMATION</span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.55, ease: easeOutEditorial }}
          >
            Let&apos;s Build Something
            <br />
            <em>Meaningful.</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.55, delay: 0.08, ease: easeOutEditorial }}
          >
            For academic collaborations, research mentorship dialogues, or institutional
            initiatives at Aarohan College of Engineering &amp; Research (all details
            below are fictional demonstration placeholders).
          </motion.p>
          <motion.a
            href="mailto:principal.demo@aarohan-example.invalid"
            className="primary-btn"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.5, delay: 0.14, ease: easeOutEditorial }}
          >
            Send Demo Inquiry <ArrowUpRight size={17} />
          </motion.a>
          <motion.div
            className="contact-details"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{ duration: 0.55, delay: 0.14, ease: easeOutEditorial }}
          >
            <span>
              <Mail /> principal.demo@aarohan-example.invalid (Demo)
            </span>
            <span>
              <Phone /> +91 20 0000 2026 (Demo)
            </span>
            <span>
              <MapPin /> Aarohan College Campus, Pune, Maharashtra, India (Demo)
            </span>
          </motion.div>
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

        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              className="back-to-top"
              aria-label="Back to top"
              onClick={handleBackToTop}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.25, ease: easeOutEditorial }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        <div className="demo-banner">
          FICTIONAL DEMO PORTFOLIO · ILLUSTRATIVE CONTENT ONLY
        </div>
      </main>
    </MotionConfig>
  )
}

export default App
