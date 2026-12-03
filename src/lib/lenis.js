import Lenis from "lenis";

import "lenis/dist/lenis.css";

const lenis = new Lenis({
  duration: 1.3,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

export default lenis;
