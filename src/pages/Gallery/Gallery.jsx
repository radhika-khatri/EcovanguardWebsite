import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaExpand, FaPlay } from "react-icons/fa";

import PageHeader from "../../components/PageHeader";
import Reveal from "../../components/Reveal";
import SectionHead from "../../components/SectionHead";
import Lightbox from "../../components/Lightbox/Lightbox";

import renderImage from "../../assets/images/segregation-render.jpg";
import chuteImage from "../../assets/images/smart-chute-system.webp";
import wssImage from "../../assets/images/wss.png";
import digesterImage from "../../assets/images/digester.jpg";
import digesterPoster from "../../assets/images/digester-poster.jpg";
import digesterVideo from "../../assets/videos/digester.mp4";
import modelVideo from "../../assets/videos/segregation-3d.mp4";

import "./Gallery.css";

const photos = [
  {
    src: renderImage,
    title: "Segregation System Render",
    text: "Organic waste is separated from plastics, metals and other contaminants before it reaches the digester.",
    alt: "3D render of the waste segregation system",
  },
  {
    src: chuteImage,
    title: "Smart Chute System Overview",
    text: "Cleaning head, door locks, sensors and the building control room in one view.",
    alt: "Overview of the Smart Garbage Chute Management System",
    detailed: true,
  },
  {
    src: wssImage,
    title: "Segregation Unit Model",
    text: "The 3D model of the waste segregation unit.",
    alt: "3D model of the waste segregation unit",
  },
  {
    src: digesterImage,
    title: "Biodigester",
    text: "The digester alongside its control panel.",
    alt: "Biodigester with its control panel",
  },
];

function Gallery() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title={<>See EcoVanguard <span className="accent">Up Close</span></>}
        text="Videos and images of our waste segregation system, the digester and the Smart Chute system, from 3D concept to working hardware."
      />

      {/* ---------- Videos ---------- */}

      <section className="section sectionTight">

        <div className="galVideos">

          <Reveal className="galVideo isLandscape">
            <figure className="galItem">
              <div className="galMedia">
                <video
                  src={modelVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Rotating 3D model of the waste segregation system"
                />
              </div>
              <figcaption>
                <h3>Segregation System in 3D</h3>
                <p>A full 360° view of the segregation unit and its sorting line.</p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="galVideo isPortrait" delay={0.1}>
            <figure className="galItem">
              <div className="galMedia">
                <video
                  src={digesterVideo}
                  poster={digesterPoster}
                  controls
                  playsInline
                  preload="none"
                />
              </div>
              <figcaption>
                <h3>Digester in Operation</h3>
                <p>Footage of the digester and its control panel.</p>
              </figcaption>
            </figure>
          </Reveal>

        </div>

      </section>

      {/* ---------- Photos ---------- */}

      <section className="section">

        <SectionHead
          eyebrow="Images"
          title="Renders, models and hardware"
          text="Select an image to view it full size."
        />

        <div className="grid2">
          {photos.map((photo, i) => (
            <Reveal key={photo.title} delay={(i % 2) * 0.08}>
              <figure className="galItem">
                <button
                  type="button"
                  className="zoomable galMedia isPhoto"
                  onClick={() => setActive(photo)}
                  aria-label={`Enlarge: ${photo.title}`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <span className="zoomHint"><FaExpand /> Enlarge</span>
                </button>
                <figcaption>
                  <h3>{photo.title}</h3>
                  <p>{photo.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

      </section>

      {/* ---------- Next ---------- */}

      <section className="section sectionTight">
        <Reveal>
          <div className="ctaBand">
            <span className="eyebrow">Interactive Demo</span>
            <h2>Go beyond pictures.</h2>
            <p>
              Operate the Smart Chute system yourself in our simulated
              control-room dashboard.
            </p>
            <div className="btnRow">
              <Link to="/dashboard" className="btn btnPrimary">
                <FaPlay /> Open the Dashboard
              </Link>
              <Link to="/solutions" className="btn btnGhost">
                Explore Solutions <FaArrowRight />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {active && (
        <Lightbox src={active.src} alt={active.alt} detailed={active.detailed} onClose={close} />
      )}

    </>
  );
}

export default Gallery;
