import { FaFan, FaLock, FaLockOpen, FaDoorOpen } from "react-icons/fa";

import { FLOORS, canOperate } from "./useChuteSim";

import "./ChuteVisual.css";

function doorStatus(door) {
  if (door.locked) {
    if (door.reason === "cleaning") return { tone: "locked", label: "Locked", note: "Cleaning" };
    if (door.reason === "blockage") return { tone: "locked", label: "Locked", note: "Blockage" };
    return { tone: "locked", label: "Locked", note: "Operator" };
  }

  if (door.open > 0) return { tone: "open", label: "In use", note: "Door open" };

  return { tone: "ready", label: "Unlocked", note: "Ready" };
}

function sensorFor(floor, state) {
  if (floor === 5 || floor === 2) {
    const blocked = state.blockage === floor;

    return {
      name: "Blockage sensor",
      value: blocked ? "Blocked" : "Clear",
      tone: blocked ? "danger" : "ok",
    };
  }

  if (floor === 4) {
    return {
      name: "Gas sampling port",
      value: `H₂S ${state.gas.h2s.toFixed(1)} ppm`,
      tone: state.gas.h2s >= 5 ? "danger" : state.gas.h2s >= 2.5 ? "warn" : "ok",
    };
  }

  if (floor === 3) {
    return {
      name: "Temp and humidity",
      value: `${state.temp.toFixed(1)}°C · ${Math.round(state.humidity)}%`,
      tone: "ok",
    };
  }

  return null;
}

function ChuteVisual({ state, view, onToggleLock }) {
  const { cleaning } = view;
  const blockedRow = state.blockage ? FLOORS.indexOf(state.blockage) : -1;

  return (
    <div className="chute">

      <div className="chuteTop">
        <div className={`chuteFan ${state.fan.fault ? "isFault" : "isOn"}`}>
          <FaFan />
        </div>
        <span>Exhaust fan · {state.fan.fault ? "Fault" : "Running"}</span>
      </div>

      <div className="chuteGrid">

        {FLOORS.map((floor, row) => {
          const door = state.doors[floor];
          const status = doorStatus(door);
          const Icon = door.locked ? FaLock : door.open > 0 ? FaDoorOpen : FaLockOpen;
          const content = (
            <>
              <span className={`chuteLed is-${status.tone}`} />
              <Icon />
              <span className="chuteDoorText">
                <strong>{status.label}</strong>
                <small>{status.note}</small>
              </span>
            </>
          );

          return (
            <div className="chuteFloor" style={{ gridRow: row + 1 }} key={floor}>
              <span className="chuteFloorName">Floor {floor}</span>
              {onToggleLock ? (
                <button
                  type="button"
                  className={`chuteDoor is-${status.tone}`}
                  disabled={!canOperate(state, floor)}
                  onClick={() => onToggleLock(floor)}
                  aria-label={`Floor ${floor} intake door: ${status.label}. ${door.locked ? "Unlock" : "Lock"}`}
                >
                  {content}
                </button>
              ) : (
                <div className={`chuteDoor is-${status.tone}`}>{content}</div>
              )}
            </div>
          );
        })}

        <div className={`chuteShaft ${state.fan.fault ? "" : "hasAirflow"}`}>
          <span className="chuteShaftLabel">Chute</span>

          {blockedRow >= 0 && (
            <div className="chuteBlockage" style={{ top: `${(blockedRow + 0.5) * 20}%` }} />
          )}

          {cleaning && (
            <div
              className={`chuteHead ${cleaning.spraying ? "isSpraying" : ""}`}
              style={{ top: `${6 + cleaning.head * 84}%` }}
            />
          )}
        </div>

        {FLOORS.map((floor, row) => {
          const sensor = sensorFor(floor, state);
          if (!sensor) return null;

          return (
            <div className="chuteSensor" style={{ gridRow: row + 1 }} key={floor}>
              <span className={`chuteDot is-${sensor.tone}`} />
              <span className="chuteSensorText">
                <small>{sensor.name}</small>
                <strong>{sensor.value}</strong>
              </span>
            </div>
          );
        })}

      </div>

      <div className="chuteBase">Collection room</div>

    </div>
  );
}

export default ChuteVisual;
