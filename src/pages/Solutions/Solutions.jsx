import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBolt,
  FaCheckCircle,
  FaPlay,
  FaSeedling,
} from "react-icons/fa";

import PageHeader from "../../components/PageHeader";
import Reveal from "../../components/Reveal";
import SectionHead from "../../components/SectionHead";

import wssImage from "../../assets/images/wss.png";
import digesterImage from "../../assets/images/digester.jpg";

import "./Solutions.css";

const steps = [
  {
    title: "Collect",
    text: "Organic waste collected from homes, farms and communities is gathered and prepared for sustainable processing.",
  },
  {
    title: "Convert",
    text: "The biodigester uses anaerobic digestion to break down organic waste naturally, reducing waste volume and producing valuable by-products.",
  },
  {
    title: "Generate",
    text: "The process generates biogas for renewable energy and nutrient-rich organic fertilizer to support sustainable agriculture.",
  },
];

const outputs = [
  {
    icon: <FaBolt />,
    title: "Renewable Biogas",
    text: "Clean biogas offers a sustainable alternative that reduces dependence on fossil fuels.",
  },
  {
    icon: <FaSeedling />,
    title: "Organic Fertilizer",
    text: "The remaining digestate becomes organic fertilizer, improving soil quality while reducing chemical usage.",
  },
];

function Solutions() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={<>From Organic Waste to <span className="accent">Clean Energy</span></>}
        text="EcoVanguard combines intelligent waste segregation with biodigestion, turning what would be an environmental burden into renewable biogas and organic fertilizer."
      />

      {/* ---------- Waste Segregation System ---------- */}

      <section className="section">

        <div className="split">
          <Reveal className="splitMedia">
            <img src={wssImage} alt="3D model of the waste segregation system" />
          </Reveal>
          <Reveal className="splitText" delay={0.1}>
            <span className="eyebrow">Waste Segregation System</span>
            <h2>Better Segregation = Better Biogas</h2>
            <p>
              The quality of biogas starts with the quality of the feedstock.
              Our Waste Segregation System separates organic waste from
              plastics, metals, glass and other contaminants before it reaches
              the digester.
            </p>
            <ul className="checkList">
              <li><FaCheckCircle />Protects pumps and agitators</li>
              <li><FaCheckCircle />Keeps the digestion process stable</li>
              <li><FaCheckCircle />Increases biogas yield and the quality of the fertilizer produced</li>
            </ul>
          </Reveal>
        </div>

      </section>

      {/* ---------- Process ---------- */}

      <section className="section">

        <SectionHead
          eyebrow="How It Works"
          title="Collect. Convert. Generate."
          text="Three steps take organic waste from a disposal problem to a source of energy."
        />

        <div className="processGrid">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <div className="card processCard">
                <span className="processIndex">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                {i < steps.length - 1 && <FaArrowRight className="processArrow" />}
              </div>
            </Reveal>
          ))}
        </div>

      </section>

      {/* ---------- Biodigester ---------- */}

      <section className="section">

        <div className="split">
          <Reveal className="splitText">
            <span className="eyebrow">Our Solution</span>
            <h2>Organic Waste = Clean Energy</h2>
            <p>
              EcoVanguard provides an intelligent biodigestion system that
              converts organic waste into renewable biogas and nutrient-rich
              fertilizer. Instead of allowing waste to become an environmental
              burden, we unlock its potential as a valuable energy resource.
            </p>
            <div className="btnRow">
              <Link to="/gallery" className="btn btnGhost">
                <FaPlay /> Watch the Digester in Operation
              </Link>
            </div>
          </Reveal>
          <Reveal className="splitMedia" delay={0.1}>
            <img src={digesterImage} alt="Biodigester with its control panel" loading="lazy" />
          </Reveal>
        </div>

        <div className="grid2 outputGrid">
          {outputs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div className="card outputCard">
                <div className="iconBadge">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </section>

      {/* ---------- Next ---------- */}

      <section className="section sectionTight">
        <Reveal>
          <div className="ctaBand">
            <span className="eyebrow">Next</span>
            <h2>It starts at the garbage chute.</h2>
            <p>
              See how our Smart Garbage Chute Management System keeps the chute
              clean, safe and monitored before waste ever reaches segregation.
            </p>
            <div className="btnRow">
              <Link to="/smart-chute" className="btn btnPrimary">
                Explore Smart Chute <FaArrowRight />
              </Link>
              <Link to="/dashboard" className="btn btnGhost">
                Try the Dashboard
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

    </>
  );
}

export default Solutions;
