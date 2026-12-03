import { GASES } from "./useChuteSim";

const MAX = 160;
const MARKS = [0, 50, 100, 150];
const COLORS = { h2s: "#7BE495", nh3: "#6FB7FF", voc: "#F5C451" };

// Vertical position, in percent of the plot height
const y = (percent) => 4 + (1 - Math.min(percent, MAX) / MAX) * 92;

// Each gas is drawn as a percentage of its own alert limit so all three share one scale
function TrendChart({ history }) {
  const step = 100 / (history.length - 1);

  return (
    <div className="trend">

      <div className="trendPlot">

        {MARKS.map((mark) => (
          <span className="trendTick" style={{ top: `${y(mark)}%` }} key={mark}>
            {mark}%
          </span>
        ))}

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          role="img"
          aria-label="Gas levels over the last 40 seconds, as a percentage of each alert limit"
        >

          {MARKS.map((mark) => (
            <line
              key={mark}
              x1="0"
              x2="100"
              y1={y(mark)}
              y2={y(mark)}
              stroke={mark === 100 ? "#FF6B6B" : "rgba(255,255,255,.1)"}
              strokeDasharray={mark === 100 ? "6 6" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {GASES.map(({ key, limit }) => (
            <polyline
              key={key}
              fill="none"
              stroke={COLORS[key]}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              points={history
                .map((sample, i) => `${i * step},${y((sample[key] / limit) * 100)}`)
                .join(" ")}
            />
          ))}

        </svg>

      </div>

      <ul className="trendLegend">
        {GASES.map(({ key, label }) => (
          <li key={key}>
            <span style={{ background: COLORS[key] }} />
            {label}
          </li>
        ))}
        <li>
          <span className="trendLimit" />
          Alert limit
        </li>
      </ul>

    </div>
  );
}

export default TrendChart;
