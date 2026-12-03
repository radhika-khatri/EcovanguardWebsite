import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBell,
  FaBroom,
  FaCamera,
  FaChartLine,
  FaCheck,
  FaDoorClosed,
  FaExclamationTriangle,
  FaFan,
  FaFlask,
  FaLock,
  FaLockOpen,
  FaNetworkWired,
  FaPlay,
  FaRedo,
  FaServer,
  FaShieldAlt,
  FaSlidersH,
  FaWind,
} from "react-icons/fa";

import PageHeader from "../../components/PageHeader";
import ChuteVisual from "./ChuteVisual";
import TrendChart from "./TrendChart";
import { GASES, STAGES, useChuteSim } from "./useChuteSim";

import "./Dashboard.css";

const STATUS_TEXT = {
  normal: "All systems normal",
  cleaning: "Cleaning in progress",
  alert: "Attention needed",
};

const AIR_TEXT = { good: "Good", elevated: "Elevated", poor: "Poor" };
const AIR_TONE = { good: "ok", elevated: "warn", poor: "danger" };

const CONTROL_ROOM = [
  { icon: <FaServer />, name: "Server-grade PC", role: "Primary controller", status: "Online" },
  { icon: <FaShieldAlt />, name: "Backup PLC", role: "Fail-safe control", status: "Standby" },
  { icon: <FaNetworkWired />, name: "BMS gateway", role: "BACnet/IP", status: "Connected" },
  { icon: <FaNetworkWired />, name: "Industrial network", role: "Ethernet / RS485", status: "Online" },
];

const clock = (time) =>
  new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

function timeAgo(ms) {
  const minutes = Math.floor(ms / 60000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;

  return `${Math.floor(minutes / 60)} h ago`;
}

function Meter({ label, value, percent, tone = "ok", mark }) {
  return (
    <div className="meter">
      <div className="meterRow">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="meterTrack">
        <div className={`meterFill is-${tone}`} style={{ width: `${Math.max(2, Math.min(100, percent))}%` }} />
        {mark && <span className="meterMark" style={{ left: `${mark}%` }} />}
      </div>
    </div>
  );
}

function Panel({ icon, title, aside, className = "", children }) {
  return (
    <section className={`panel ${className}`}>
      <header className="panelHead">
        <h2>{icon}{title}</h2>
        {aside}
      </header>
      {children}
    </section>
  );
}

function Dashboard() {
  const { state, view, actions } = useChuteSim();
  const { cleaning } = view;
  const tone = { normal: "ok", cleaning: "info", alert: "danger" }[view.status];
  const lowTank = state.detergent < 20 || state.disinfectant < 20;

  return (
    <>
      <PageHeader
        eyebrow="Dashboard Demo"
        title="Smart Chute Control Dashboard"
        text="An interactive demo of the central monitoring view. Every reading is simulated in your browser and no hardware is connected. Use the controls to see how the system responds."
      />

      <div className="dash">

        <div className="dashBar">
          <div>
            <strong>Demo Tower · Chute A</strong>
            <span>5 floors · retrofit installation</span>
          </div>
          <div className="dashBarRight">
            <span className="dashBadge">Simulated data</span>
            <span className={`dashStatus is-${tone}`}>
              <i />
              {STATUS_TEXT[view.status]}
            </span>
            <time>{clock(state.now)}</time>
            <button type="button" className="dashBtn" onClick={actions.reset}>
              <FaRedo /> Reset demo
            </button>
          </div>
        </div>

        {/* ---------- Headline numbers ---------- */}

        <div className="dashKpis">

          <div className={`kpi is-${tone}`}>
            <span className="kpiIcon">{view.status === "alert" ? <FaExclamationTriangle /> : <FaCheck />}</span>
            <div>
              <small>System status</small>
              <strong>{view.alarms[0] ?? STATUS_TEXT[view.status]}</strong>
              <span>
                {view.alarms.length > 1
                  ? `+${view.alarms.length - 1} more active alert${view.alarms.length > 2 ? "s" : ""}`
                  : view.alarms.length === 1
                    ? "1 active alert"
                    : "No active alerts"}
              </span>
            </div>
          </div>

          <div className="kpi">
            <span className="kpiIcon"><FaDoorClosed /></span>
            <div>
              <small>Intake doors</small>
              <strong>{view.lockedCount} of 5 locked</strong>
              <span>{state.openings} door openings today</span>
            </div>
          </div>

          <div className={`kpi is-${AIR_TONE[view.air]}`}>
            <span className="kpiIcon"><FaWind /></span>
            <div>
              <small>Air quality</small>
              <strong>{AIR_TEXT[view.air]}</strong>
              <span>H₂S {state.gas.h2s.toFixed(1)} ppm</span>
            </div>
          </div>

          <div className={`kpi is-${state.fan.fault ? "danger" : "ok"}`}>
            <span className="kpiIcon"><FaFan /></span>
            <div>
              <small>Exhaust fan</small>
              <strong>{state.fan.fault ? "Fault" : "Running"}</strong>
              <span>{Math.round(state.fan.airflow).toLocaleString()} m³/h airflow</span>
            </div>
          </div>

        </div>

        {/* ---------- Live view and controls ---------- */}

        <div className="dashMain">

          <Panel
            className="panelChute"
            icon={<FaDoorClosed />}
            title="Live chute view"
            aside={<span className="panelHint">Tap a door to lock or unlock it</span>}
          >
            <ChuteVisual state={state} view={view} onToggleLock={actions.toggleLock} />
          </Panel>

          <div className="dashSide">

            <Panel
              icon={<FaBroom />}
              title="Cleaning cycle"
              aside={<span className="panelHint">Last cleaned {timeAgo(state.now - state.lastCleaned)}</span>}
            >
              <div className="cycleNow">
                <strong>{cleaning ? cleaning.label : "Idle"}</strong>
                <span>{cleaning ? `${Math.round(cleaning.progress * 100)}%` : "Ready"}</span>
              </div>
              <div className="meterTrack cycleTrack">
                <div className="meterFill is-info" style={{ width: `${cleaning ? cleaning.progress * 100 : 0}%` }} />
              </div>
              <ol className="cycleSteps">
                {STAGES.map((stage, i) => (
                  <li
                    key={stage.key}
                    className={!cleaning ? "" : i < cleaning.stage ? "isDone" : i === cleaning.stage ? "isActive" : ""}
                  >
                    <i>{cleaning && i < cleaning.stage ? <FaCheck /> : i + 1}</i>
                    {stage.label}
                  </li>
                ))}
              </ol>
              <button
                type="button"
                className="dashBtn isPrimary isWide"
                disabled={Boolean(cleaning) || Boolean(state.blockage)}
                onClick={actions.startCleaning}
              >
                <FaPlay /> {cleaning ? "Cleaning in progress" : "Start cleaning cycle"}
              </button>
              {state.blockage && <p className="panelNote">Clear the blockage before starting a cleaning cycle.</p>}
            </Panel>

            <Panel icon={<FaSlidersH />} title="Controls">
              <h3 className="panelSub">Intake doors</h3>
              <div className="btnGrid">
                <button type="button" className="dashBtn" disabled={Boolean(cleaning)} onClick={actions.lockAll}>
                  <FaLock /> Lock all
                </button>
                <button type="button" className="dashBtn" disabled={Boolean(cleaning)} onClick={actions.unlockAll}>
                  <FaLockOpen /> Unlock all
                </button>
              </div>

              <h3 className="panelSub">Simulate an event</h3>
              <div className="btnGrid">
                {state.blockage ? (
                  <button type="button" className="dashBtn isOk" onClick={actions.clearBlockage}>
                    Clear blockage
                  </button>
                ) : (
                  <button type="button" className="dashBtn isDanger" disabled={Boolean(cleaning)} onClick={actions.simulateBlockage}>
                    Blockage
                  </button>
                )}
                <button
                  type="button"
                  className="dashBtn isDanger"
                  disabled={state.spike > 0 || state.dosing}
                  onClick={actions.simulateOdor}
                >
                  Odor spike
                </button>
                {state.fan.fault ? (
                  <button type="button" className="dashBtn isOk" onClick={actions.resetFan}>
                    Restore fan
                  </button>
                ) : (
                  <button type="button" className="dashBtn isDanger" onClick={actions.simulateFanFault}>
                    Fan fault
                  </button>
                )}
              </div>
              <p className="panelNote">
                Trigger a fault to watch the alerts, door locks and automatic dosing respond.
              </p>
            </Panel>

            <Panel
              icon={<FaWind />}
              title="Odor and gas"
              aside={state.dosing && <span className="dashStatus is-info"><i />Dosing active</span>}
            >
              {GASES.map(({ key, label, unit, limit, digits }) => {
                const ratio = state.gas[key] / limit;

                return (
                  <Meter
                    key={key}
                    label={label}
                    value={`${state.gas[key].toFixed(digits)} ${unit}`}
                    percent={(ratio / 1.5) * 100}
                    mark={100 / 1.5}
                    tone={ratio >= 1 ? "danger" : ratio >= 0.5 ? "warn" : "ok"}
                  />
                );
              })}
              <div className="statPair">
                <div>
                  <small>Temperature</small>
                  <strong>{state.temp.toFixed(1)}°C</strong>
                </div>
                <div>
                  <small>Humidity</small>
                  <strong>{Math.round(state.humidity)}%</strong>
                </div>
              </div>
            </Panel>

            <Panel
              icon={<FaFlask />}
              title="Dosing and water"
              aside={
                <button type="button" className="dashBtn isSmall" onClick={actions.refill}>
                  Refill
                </button>
              }
            >
              <Meter
                label="Detergent"
                value={`${Math.round(state.detergent)}%`}
                percent={state.detergent}
                tone={state.detergent < 20 ? "danger" : "ok"}
              />
              <Meter
                label="Disinfectant"
                value={`${Math.round(state.disinfectant)}%`}
                percent={state.disinfectant}
                tone={state.disinfectant < 20 ? "danger" : "ok"}
              />
              <div className="statPair">
                <div>
                  <small>Water pressure</small>
                  <strong>{state.water.toFixed(1)} bar</strong>
                </div>
                <div>
                  <small>Supply pump</small>
                  <strong>{cleaning?.spraying ? "Running" : "Idle"}</strong>
                </div>
              </div>
              {lowTank && <p className="panelNote isWarn">A tank is below 20%. Refill before the next cycle.</p>}
            </Panel>

            <Panel icon={<FaFan />} title="Exhaust fan">
              <div className="statPair isTop">
                <div>
                  <small>Status</small>
                  <strong className={state.fan.fault ? "textDanger" : "textOk"}>
                    {state.fan.fault ? "Fault" : "Running"}
                  </strong>
                </div>
                <div>
                  <small>Airflow</small>
                  <strong>{Math.round(state.fan.airflow).toLocaleString()} m³/h</strong>
                </div>
                <div>
                  <small>Static pressure</small>
                  <strong>{Math.round(state.fan.pressure)} Pa</strong>
                </div>
              </div>
            </Panel>

            <Panel icon={<FaCamera />} title="Condition monitoring">
              <div className="statPair isTop">
                <div>
                  <small>Chute lining</small>
                  <strong className="textOk">{state.liner.score}% · Good</strong>
                </div>
                <div>
                  <small>Last inspection</small>
                  <strong>{timeAgo(state.now - state.liner.inspected)}</strong>
                </div>
              </div>
              <p className="panelNote">
                The camera on the cleaning head inspects the lining at the end of every cycle.
              </p>
            </Panel>

          </div>

        </div>

        {/* ---------- Trends and alerts ---------- */}

        <div className="dashLower">

          <Panel
            icon={<FaChartLine />}
            title="Gas trend"
            aside={<span className="panelHint">Last 40 seconds · % of alert limit</span>}
          >
            <TrendChart history={state.history} />
          </Panel>

          <Panel icon={<FaBell />} title="Alerts and events">
            <ul className="events" data-lenis-prevent>
              {state.events.map((event) => (
                <li key={event.id} className={`is-${event.level}`}>
                  <time>{clock(event.time)}</time>
                  <span>{event.text}</span>
                </li>
              ))}
            </ul>
          </Panel>

        </div>

        {/* ---------- Control room ---------- */}

        <Panel icon={<FaServer />} title="Building control room">
          <div className="roomGrid">
            {CONTROL_ROOM.map((item) => (
              <div className="roomItem" key={item.name}>
                <span className="kpiIcon">{item.icon}</span>
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </div>
                <span className="dashStatus is-ok"><i />{item.status}</span>
              </div>
            ))}
          </div>
        </Panel>

        <div className="dashFoot">
          <p>Want to know how the hardware behind this dashboard works?</p>
          <Link to="/smart-chute" className="textLink">
            Explore the Smart Chute system <FaArrowRight />
          </Link>
        </div>

      </div>
    </>
  );
}

export default Dashboard;
