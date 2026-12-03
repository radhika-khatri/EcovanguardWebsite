import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBroom,
  FaCamera,
  FaCheckCircle,
  FaDesktop,
  FaDoorClosed,
  FaExclamationTriangle,
  FaExpand,
  FaFan,
  FaFlask,
  FaLock,
  FaNetworkWired,
  FaPlay,
  FaSatelliteDish,
  FaServer,
  FaSyncAlt,
  FaWind,
} from "react-icons/fa";

import PageHeader from "../../components/PageHeader";
import Reveal from "../../components/Reveal";
import SectionHead from "../../components/SectionHead";
import Lightbox from "../../components/Lightbox/Lightbox";

import chuteImage from "../../assets/images/smart-chute-system.webp";

import "./SmartChute.css";

const OVERVIEW_ALT =
  "Cutaway of a five-floor building showing the Smart Garbage Chute Management System: cleaning head, door locks, sensors, dosing and water modules, and the building control room";

const functions = [
  {
    icon: <FaBroom />,
    title: "Automated Chute Cleaning",
    text: "A rotating cleaning head with spray nozzles and brushes cleans the chute from the inside.",
  },
  {
    icon: <FaLock />,
    title: "Chute Intake Locking",
    text: "An electromagnetic lock and door sensor on the garbage chute hopper door.",
  },
  {
    icon: <FaExclamationTriangle />,
    title: "Blockage Detection",
    text: "IR, ultrasonic and laser sensing at multiple levels of the chute.",
  },
  {
    icon: <FaWind />,
    title: "Odor Detection & Control",
    text: "H₂S, NH₃ and VOC monitoring with automatic deodorizer and disinfectant dosing.",
  },
  {
    icon: <FaFan />,
    title: "Exhaust Fan Monitoring",
    text: "Fan status, airflow and pressure monitoring.",
  },
  {
    icon: <FaCamera />,
    title: "Condition Monitoring",
    text: "Chute lining inspection by camera.",
  },
];

const modules = [
  {
    icon: <FaSyncAlt />,
    title: "Rotating Cleaning Head",
    note: "Compact and retractable",
    points: [
      "High-pressure water and chemical inlet",
      "Swivel arm that offsets to the left or right",
      "High-pressure spray nozzles",
      "Rotating brushes for targeted cleaning",
      "Inspection camera with LED",
    ],
  },
  {
    icon: <FaDoorClosed />,
    title: "Door Locking Module",
    note: "Fits the existing intake door",
    points: [
      "Electromagnetic lock",
      "Door sensor",
      "LED indicator",
      "Local buzzer",
    ],
  },
  {
    icon: <FaSatelliteDish />,
    title: "Sensor Modules",
    note: "Modular clamp-on",
    points: [
      "Blockage sensors (IR / ultrasonic)",
      "Odor and gas sampling port (H₂S, NH₃, VOC)",
      "Temperature and humidity sensor",
    ],
  },
  {
    icon: <FaFlask />,
    title: "Service Modules",
    note: "Mounted above the chute",
    points: [
      "Cleaning module, offset and ceiling mounted",
      "Chemical dosing module for detergent and disinfectant",
      "Water supply module",
      "Monitoring kit for the existing exhaust fan",
    ],
  },
];

const retrofit = [
  { title: "Sensor Module", text: "Clamp-on" },
  { title: "Door Locking Kit", text: "On the existing hopper door" },
  { title: "Cleaning Module", text: "Offset mount" },
];

const fieldModules = [
  "Cleaning module",
  "Sensors (blockage, gas, temperature and more)",
  "Door locking module",
  "Exhaust monitoring",
  "Pumps and dosing",
];

const controlRoom = [
  {
    title: "Server-grade PC",
    note: "Primary controller",
    points: ["AI and algorithms", "3D dashboard", "Trends and alerts", "License management"],
  },
  { title: "Backup PLC", note: "Fail-safe control" },
  { title: "BMS gateway", note: "BACnet/IP integration" },
];

function SmartChute() {
  const [zoomed, setZoomed] = useState(false);
  const closeZoom = useCallback(() => setZoomed(false), []);

  return (
    <>
      <PageHeader
        eyebrow="Smart Chute"
        title={<>Smart Garbage Chute <span className="accent">Management System</span></>}
        text="A retrofit system that adds automated cleaning, intake locking, blockage and odor detection, and central monitoring to the garbage chute a building already has."
      >
        <ul className="chuteTags">
          <li className="pill">Modular</li>
          <li className="pill">Retrofit</li>
          <li className="pill">BMS Integrated</li>
        </ul>
      </PageHeader>

      {/* ---------- Overview ---------- */}

      <section className="section sectionTight">
        <Reveal>
          <figure className="overview">
            <button
              type="button"
              className="zoomable"
              onClick={() => setZoomed(true)}
              aria-label="Enlarge the system overview"
            >
              <img src={chuteImage} alt={OVERVIEW_ALT} width="1536" height="1024" />
              <span className="zoomHint"><FaExpand /> Enlarge</span>
            </button>
            <figcaption>
              System overview: field modules on the chute, service modules
              above it and a centralised building control room.
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* ---------- Key functions ---------- */}

      <section className="section">

        <SectionHead
          eyebrow="Key Functions"
          title="Seven functions in one system"
          text="Everything a garbage chute needs to stay clean, safe and odor free, working together."
        />

        <div className="grid3">
          {functions.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08}>
              <div className="card featureCard">
                <div className="iconBadge">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="card centralCard">
            <div className="iconBadge"><FaDesktop /></div>
            <div className="centralText">
              <h3>Central Monitoring & BMS</h3>
              <p>
                A real-time 3D view with alerts and trends, integrated with the
                building management system over BACnet/IP.
              </p>
            </div>
            <Link to="/dashboard" className="btn btnPrimary">
              <FaPlay /> Try the Dashboard
            </Link>
          </div>
        </Reveal>

      </section>

      {/* ---------- Hardware ---------- */}

      <section className="section">

        <SectionHead
          eyebrow="Inside the System"
          title="Built from modular parts"
          text="Each module does one job and connects to the same control system."
        />

        <div className="grid2">
          {modules.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.08}>
              <div className="card moduleCard">
                <div className="moduleHead">
                  <div className="iconBadge">{item.icon}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <span>{item.note}</span>
                  </div>
                </div>
                <ul className="checkList">
                  {item.points.map((point) => (
                    <li key={point}><FaCheckCircle />{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

      </section>

      {/* ---------- Retrofit ---------- */}

      <section className="section">
        <div className="split">
          <Reveal className="splitText">
            <span className="eyebrow">Modular Retrofit Design</span>
            <h2>Designed for the chute you already have.</h2>
            <p>
              The system is a retrofit installation on the existing garbage
              chute. Its modules clamp on or mount on brackets.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="retrofitList">
              {retrofit.map((item, i) => (
                <li key={item.title}>
                  <span>0{i + 1}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.text}</small>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- Architecture ---------- */}

      <section className="section">

        <SectionHead
          eyebrow="System Architecture"
          title="From the chute to the control room"
          text="Field modules report over an industrial network to a centralised control room in the building."
        />

        <Reveal>
          <div className="arch">

            <div className="archCol">
              <div className="archHead">
                <FaSatelliteDish />
                <div>
                  <h3>Field Modules</h3>
                  <span>On the chute</span>
                </div>
              </div>
              <ul className="checkList">
                {fieldModules.map((item) => (
                  <li key={item}><FaCheckCircle />{item}</li>
                ))}
              </ul>
            </div>

            <div className="archLink">
              <FaNetworkWired />
              <strong>Industrial Network</strong>
              <span>Ethernet / RS485</span>
            </div>

            <div className="archCol">
              <div className="archHead">
                <FaServer />
                <div>
                  <h3>Control Room</h3>
                  <span>In the building</span>
                </div>
              </div>
              <ul className="archRoom">
                {controlRoom.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.note}</span>
                    {item.points && <p>{item.points.join(" · ")}</p>}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </Reveal>

      </section>

      {/* ---------- Next ---------- */}

      <section className="section sectionTight">
        <Reveal>
          <div className="ctaBand">
            <span className="eyebrow">Interactive Demo</span>
            <h2>Run the system yourself.</h2>
            <p>
              Lock doors, start a cleaning cycle and trigger faults in a
              simulated control-room dashboard.
            </p>
            <div className="btnRow">
              <Link to="/dashboard" className="btn btnPrimary">
                <FaPlay /> Open the Dashboard
              </Link>
              <Link to="/gallery" className="btn btnGhost">
                Visit the Gallery <FaArrowRight />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {zoomed && <Lightbox src={chuteImage} alt={OVERVIEW_ALT} detailed onClose={closeZoom} />}

    </>
  );
}

export default SmartChute;
