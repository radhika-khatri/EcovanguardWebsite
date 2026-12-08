import { useCallback, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaBolt,
  FaBuilding,
  FaCheckCircle,
  FaExpand,
  FaGlobe,
  FaGlobeAmericas,
  FaHome,
  FaIndustry,
  FaLeaf,
  FaLightbulb,
  FaPlay,
  FaRecycle,
  FaSeedling,
  FaSolarPanel,
  FaTrash,
  FaUniversity,
} from "react-icons/fa";

import Reveal from "../../components/Reveal";
import SectionHead from "../../components/SectionHead";
import Lightbox from "../../components/Lightbox/Lightbox";
import ChuteVisual from "../Dashboard/ChuteVisual";
import { useChuteSim } from "../Dashboard/useChuteSim";

import problemImage from "../../assets/images/problem.jpg";
import wssImage from "../../assets/images/wss.png";
import digesterImage from "../../assets/images/digester.jpg";
import chuteImage from "../../assets/images/smart-chute-system.png";
import aditImage from "../../assets/images/Adit.png";
import radhikaImage from "../../assets/images/Radhika.png";

import "./Home.css";

const highlights = [
  { title: "Waste Segregation", text: "AI powered sorting of organics from contaminants" },
  { title: "Biodigestion", text: "Renewable biogas and organic fertilizer from waste" },
  { title: "Smart Chute", text: "Automated cleaning, locking and blockage detection" },
  { title: "Central Monitoring", text: "Live alerts, trends and BMS integration" },
];

const challenges = [
  {
    icon: <FaTrash />,
    title: "Organic Waste",
    text: "Food waste and agricultural residue continue to accumulate instead of being transformed into valuable resources.",
  },
  {
    icon: <FaBolt />,
    title: "Energy Dependence",
    text: "Communities still depend heavily on fossil fuels despite the availability of renewable alternatives.",
  },
  {
    icon: <FaLeaf />,
    title: "Environmental Impact",
    text: "Organic waste releases greenhouse gases while degrading our environment and contributing to climate change.",
  },
];

const solutions = [
  {
    tag: "Waste Segregation System",
    title: "Better Segregation = Better Biogas",
    text: "The quality of biogas starts with the quality of the feedstock. Our system separates organic waste from contaminants before it reaches the digester.",
    points: [
      "Removes plastics, metals, glass and other contaminants",
      "Protects pumps and agitators",
      "Increases biogas yield and fertilizer quality",
    ],
    image: wssImage,
    alt: "3D model of the waste segregation system",
    mediaClass: "isTall",
    links: [{ to: "/solutions", label: "See how it works" }],
  },
  {
    tag: "Biodigester",
    title: "Organic Waste = Clean Energy",
    text: "An intelligent biodigestion system that converts organic waste into renewable biogas and nutrient-rich fertilizer, unlocking its potential as a valuable energy resource.",
    points: [
      "Breaks waste down naturally through anaerobic digestion",
      "Generates biogas for renewable energy",
      "Produces organic fertilizer for sustainable agriculture",
    ],
    image: digesterImage,
    alt: "Biodigester with its control panel",
    links: [{ to: "/solutions", label: "See how it works" }],
  },
  {
    tag: "Smart Garbage Chute Management System",
    title: "Modular. Retrofit. BMS Integrated.",
    text: "A retrofit kit that turns an existing garbage chute into a self-cleaning, monitored system, managed from one central dashboard.",
    points: [
      "Automated cleaning with a rotating spray and brush head",
      "Intake door locking and blockage detection",
      "Odor control with H₂S, NH₃ and VOC monitoring",
    ],
    image: chuteImage,
    alt: "Overview of the Smart Garbage Chute Management System",
    rowClass: "smartChuteRow",
    expandable: true,
    links: [
      { to: "/smart-chute", label: "Explore the system" },
      { to: "/dashboard", label: "Try the dashboard" },
    ],
  },
];

const impact = [
  {
    icon: <FaRecycle />,
    title: "Circular Waste Management",
    text: "Organic waste is transformed into valuable energy and nutrient-rich fertilizer instead of ending up in landfills.",
  },
  {
    icon: <FaSolarPanel />,
    title: "Renewable Energy",
    text: "Clean biogas offers a sustainable alternative that reduces dependence on fossil fuels.",
  },
  {
    icon: <FaSeedling />,
    title: "Sustainable Agriculture",
    text: "The remaining digestate becomes organic fertilizer, improving soil quality while reducing chemical usage.",
  },
  {
    icon: <FaGlobeAmericas />,
    title: "Lower Environmental Impact",
    text: "Capturing methane before it reaches the atmosphere contributes to cleaner air and a healthier planet.",
  },
];

const useCases = [
  {
    icon: <FaHome />,
    title: "Residential Communities",
    text: "Convert household organic waste into renewable energy while reducing landfill dependency.",
  },
  {
    icon: <FaLeaf />,
    title: "Date Palm Farms",
    text: "Transform agricultural waste into valuable biogas and nutrient-rich organic fertilizer.",
  },
  {
    icon: <FaUniversity />,
    title: "Universities & Campuses",
    text: "Manage cafeteria waste responsibly while demonstrating sustainable innovation.",
  },
  {
    icon: <FaBuilding />,
    title: "Commercial Buildings",
    text: "Improve waste management practices while supporting long-term environmental goals.",
  },
];

const features = [
  {
    icon: <FaRecycle />,
    title: "Circular Economy",
    text: "Waste is transformed into energy and fertilizer instead of becoming pollution.",
  },
  {
    icon: <FaLeaf />,
    title: "Cleaner Environment",
    text: "Reduce greenhouse gas emissions through responsible organic waste treatment.",
  },
  {
    icon: <FaIndustry />,
    title: "Scalable Solution",
    text: "Suitable for communities, farms, campuses and commercial facilities.",
  },
  {
    icon: <FaLightbulb />,
    title: "Smart Operation",
    text: "Designed to simplify waste management while improving operational efficiency.",
  },
  {
    icon: <FaSeedling />,
    title: "Organic Fertilizer",
    text: "Produce nutrient-rich fertilizer that supports healthier agricultural practices.",
  },
  {
    icon: <FaGlobe />,
    title: "Future Ready",
    text: "Built to support cleaner cities and a more sustainable future.",
  },
];

const founders = [
  {
    image: aditImage,
    name: "Adit Tewari",
    role: "Co-Founder",
    quote: "Building practical climate solutions that transform waste into opportunity.",
  },
  {
    image: radhikaImage,
    name: "Radhika Khatri",
    role: "Co-Founder",
    quote: "Creating a future where sustainability becomes a part of everyday life.",
    zoom: true,
  },
];

function CardGrid({ items, columns }) {
  return (
    <div className={`grid${columns}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % columns) * 0.08}>
          <div className="card featureCard">
            <div className="iconBadge">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function DemoPreview() {
  const { state, view } = useChuteSim();

  return (
    <div className="demoPreview">
      <div className="demoPreviewBar">
        <span><i />Live preview</span>
        <span>Simulated data</span>
      </div>
      <ChuteVisual state={state} view={view} />
    </div>
  );
}

function Home() {
  const [diagramOpen, setDiagramOpen] = useState(false);
  const diagramButton = useRef(null);
  const closeDiagram = useCallback(() => {
    setDiagramOpen(false);
    diagramButton.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>

      {/* ---------- Hero ---------- */}

      <section className="hero">

        <div className="overlay"></div>

        <div className="heroContent">

          <motion.span
            className="pill"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Smart waste management for buildings and farms
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Fueling the <span className="accent">Future</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            EcoVanguard is a sustainability driven startup delivering smart waste
            management solutions for commercial buildings and farms through AI
            powered segregation, IoT integration, and automated sorting systems
            that reduce landfill waste and improve efficiency.
          </motion.p>

          <motion.div
            className="btnRow heroActions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Link to="/solutions" className="btn btnPrimary">
              Explore Solutions <FaArrowRight />
            </Link>
            <Link to="/dashboard" className="btn btnGhost">
              <FaPlay /> View Live Demo
            </Link>
          </motion.div>

        </div>

        <motion.ul
          className="heroStrip"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          {highlights.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </motion.ul>

      </section>

      {/* ---------- Challenge ---------- */}

      <section className="section">

        <div className="split challengeTop">
          <Reveal className="splitText">
            <span className="eyebrow">The Challenge</span>
            <h2>Waste shouldn't end up in landfills.</h2>
            <p>
              Every day, enormous amounts of organic waste are discarded while
              communities continue relying on non-renewable energy. Valuable
              resources are lost, methane escapes into the atmosphere, and
              sustainable opportunities remain untapped.
            </p>
          </Reveal>
          <Reveal className="splitMedia" delay={0.1}>
            <img src={problemImage} alt="Waste piled up at a landfill" loading="lazy" />
          </Reveal>
        </div>

        <CardGrid items={challenges} columns={3} />

      </section>

      {/* ---------- Solutions ---------- */}

      <section className="section">

        <SectionHead
          eyebrow="Our Solutions"
          title="Three systems. One cleaner waste stream."
          text="From the moment waste enters the chute to the energy it becomes, EcoVanguard covers every step."
        />

        <div className="solutionList">
          {solutions.map((item, i) => (
            <Reveal key={item.tag}>
              <article className={`solutionRow ${i % 2 ? "isFlipped" : ""} ${item.rowClass ?? ""}`}>
                <div className="solutionVisual">
                  <div className={`solutionMedia ${item.mediaClass ?? ""}`}>
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  {item.expandable && (
                    <button
                      ref={diagramButton}
                      type="button"
                      className="diagramButton"
                      aria-haspopup="dialog"
                      onClick={() => setDiagramOpen(true)}
                    >
                      <FaExpand aria-hidden="true" /> View full diagram
                    </button>
                  )}
                </div>
                <div className="solutionText">
                  <div className="solutionIntro">
                    <span className="solutionIndex">0{i + 1}</span>
                    <span className="eyebrow">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                  <div className="solutionDetails">
                    <ul className="checkList">
                      {item.points.map((point) => (
                        <li key={point}><FaCheckCircle />{point}</li>
                      ))}
                    </ul>
                    <div className="solutionLinks">
                      {item.links.map((link) => (
                        <Link key={link.to} to={link.to} className="textLink">
                          {link.label} <FaArrowRight />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
              {item.expandable && diagramOpen && (
                <Lightbox src={item.image} alt={item.alt} detailed onClose={closeDiagram} />
              )}
            </Reveal>
          ))}
        </div>

      </section>

      {/* ---------- Dashboard teaser ---------- */}

      <section className="section">
        <div className="split demoTeaser">
          <Reveal className="splitText">
            <span className="eyebrow">Interactive Demo</span>
            <h2>See the Smart Chute dashboard in action.</h2>
            <p>
              Lock intake doors, start a cleaning cycle or trigger a blockage and
              watch the system respond, all from a simulated control-room
              dashboard that runs in your browser.
            </p>
            <div className="btnRow">
              <Link to="/dashboard" className="btn btnPrimary">
                <FaPlay /> Open the Dashboard
              </Link>
              <Link to="/gallery" className="btn btnGhost">
                Watch Videos
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <DemoPreview />
          </Reveal>
        </div>
      </section>

      {/* ---------- Impact ---------- */}

      <section className="section">
        <SectionHead
          eyebrow="Our Impact"
          title="Building a Cleaner Future, One Biodigester at a Time."
          text="EcoVanguard transforms organic waste into renewable resources, helping communities reduce emissions, generate clean energy, and create a more circular economy."
        />
        <CardGrid items={impact} columns={4} />
      </section>

      {/* ---------- Use cases ---------- */}

      <section className="section">
        <SectionHead
          eyebrow="Use Cases"
          title="Designed for Every Scale"
          text="EcoVanguard adapts seamlessly across residential, agricultural, educational, and commercial environments, making sustainable waste management accessible wherever organic waste is generated."
        />
        <CardGrid items={useCases} columns={4} />
      </section>

      {/* ---------- Why EcoVanguard ---------- */}

      <section className="section">
        <SectionHead
          eyebrow="Why EcoVanguard"
          title="More Than A Biodigester. A Sustainable Ecosystem."
          text="We believe sustainability should become part of everyday life. EcoVanguard is designed to make waste management cleaner, simpler and more valuable for communities, institutions and businesses."
        />
        <CardGrid items={features} columns={3} />
      </section>

      {/* ---------- Founders ---------- */}

      <section className="section">

        <SectionHead
          eyebrow="Our Founders"
          title="The Minds Behind EcoVanguard"
          text="EcoVanguard was founded with a shared vision of transforming organic waste into valuable resources through sustainable innovation. Our mission is to create solutions that contribute to a cleaner, greener and more sustainable future."
        />

        <div className="founderGrid">
          {founders.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.1}>
              <div className="card founderCard">
                <div className="founderImage">
                  <img
                    src={person.image}
                    alt={person.name}
                    className={person.zoom ? "isZoomed" : ""}
                    loading="lazy"
                  />
                </div>
                <h3>{person.name}</h3>
                <h4>{person.role}</h4>
                <p>“{person.quote}”</p>
              </div>
            </Reveal>
          ))}
        </div>

      </section>

      {/* ---------- Call to action ---------- */}

      <section className="section sectionTight">
        <Reveal>
          <div className="ctaBand">
            <span className="eyebrow">Turning Sustainability Into Habit</span>
            <h2>Ready to see what your waste can do?</h2>
            <p>
              Explore the technology behind EcoVanguard, or watch it at work in
              our gallery.
            </p>
            <div className="btnRow">
              <Link to="/solutions" className="btn btnPrimary">
                Explore Solutions <FaArrowRight />
              </Link>
              <Link to="/gallery" className="btn btnGhost">
                Visit the Gallery
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

    </>
  );
}

export default Home;
