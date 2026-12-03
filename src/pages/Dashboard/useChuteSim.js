import { useEffect, useMemo, useReducer } from "react";

// Everything here is simulated in the browser. No hardware is connected.

export const FLOORS = [5, 4, 3, 2, 1];

export const BLOCKAGE_SENSORS = [5, 2];

export const GASES = [
  { key: "h2s", label: "H₂S", unit: "ppm", limit: 5, digits: 1 },
  { key: "nh3", label: "NH₃", unit: "ppm", limit: 25, digits: 1 },
  { key: "voc", label: "VOC", unit: "ppb", limit: 500, digits: 0 },
];

export const STAGES = [
  { key: "lock", label: "Locking intake doors", ticks: 2 },
  { key: "rinse", label: "Pre-rinse", ticks: 5 },
  { key: "wash", label: "Detergent wash", ticks: 5 },
  { key: "scrub", label: "Brush scrub", ticks: 5 },
  { key: "disinfect", label: "Disinfection", ticks: 5 },
  { key: "inspect", label: "Final rinse and camera inspection", ticks: 4 },
  { key: "unlock", label: "Unlocking intake doors", ticks: 2 },
];

const TOTAL_TICKS = STAGES.reduce((sum, stage) => sum + stage.ticks, 0);

const BASE = { h2s: 0.6, nh3: 3.5, voc: 160 };
const SPIKE = { h2s: 8.5, nh3: 34, voc: 760 };
const FAN = { airflow: 1450, pressure: 120 };
const HISTORY = 40;
const MAX_EVENTS = 40;
const HOUR = 60 * 60 * 1000;

function createState(now) {
  const history = Array.from({ length: HISTORY }, (_, i) => ({
    h2s: BASE.h2s * (1 + 0.12 * Math.sin(i * 0.9)),
    nh3: BASE.nh3 * (1 + 0.1 * Math.sin(i * 0.6 + 1)),
    voc: BASE.voc * (1 + 0.1 * Math.sin(i * 0.75 + 2)),
  }));

  return {
    now,
    doors: Object.fromEntries(
      FLOORS.map((floor) => [floor, { locked: false, reason: null, open: 0 }])
    ),
    openings: 86,
    blockage: null,
    cleaning: null,
    lastCleaned: now - 19 * HOUR,
    fan: { fault: false, ...FAN },
    gas: { ...BASE },
    temp: 27.4,
    humidity: 61,
    spike: 0,
    dosing: false,
    detergent: 78,
    disinfectant: 64,
    water: 4.2,
    liner: { score: 96, inspected: now - 19 * HOUR },
    history,
    events: [
      { id: 0, time: now, level: "info", text: "Dashboard connected. Showing simulated data" },
    ],
    seq: 1,
  };
}

function withEvents(state, now, entries) {
  let { events, seq } = state;

  for (const [level, text] of entries) {
    events = [{ id: seq, time: now, level, text }, ...events];
    seq += 1;
  }

  return { events: events.slice(0, MAX_EVENTS), seq };
}

function mapDoors(doors, change) {
  return Object.fromEntries(
    Object.entries(doors).map(([floor, door]) => [floor, change(door, Number(floor))])
  );
}

function releaseDoors(doors, reason) {
  return mapDoors(doors, (door) =>
    door.reason === reason ? { ...door, locked: false, reason: null } : door
  );
}

// The operator cannot override a lock the system is holding for safety
export function canOperate(state, floor) {
  const door = state.doors[floor];

  if (state.cleaning) return false;
  if (state.blockage && floor >= state.blockage) return false;

  return !door.locked || door.reason === "manual";
}

function tick(state, { now, rand }) {
  const noise = (i, amount) => (rand[i] - 0.5) * 2 * amount;
  const log = [];

  // Residents using the chute
  let openings = state.openings;
  let doors = mapDoors(state.doors, (door) =>
    door.open > 0 ? { ...door, open: door.open - 1 } : door
  );

  if (rand[0] < 0.2) {
    const free = FLOORS.filter((floor) => !doors[floor].locked && doors[floor].open === 0);

    if (free.length) {
      const floor = free[Math.floor(rand[1] * free.length)];
      doors = { ...doors, [floor]: { ...doors[floor], open: 3 } };
      openings += 1;
    }
  }

  // Exhaust fan
  const fan = state.fan.fault
    ? {
        fault: true,
        airflow: state.fan.airflow < 8 ? 0 : state.fan.airflow * 0.4,
        pressure: state.fan.pressure < 2 ? 0 : state.fan.pressure * 0.4,
      }
    : {
        fault: false,
        airflow: state.fan.airflow + (FAN.airflow - state.fan.airflow) * 0.45 + noise(2, 16),
        pressure: state.fan.pressure + (FAN.pressure - state.fan.pressure) * 0.45 + noise(3, 2),
      };

  // Odor and gas levels
  const spiking = state.spike > 0 && !state.dosing;
  const lift = state.fan.fault ? 1.8 : 1;
  const rate = spiking ? 0.4 : state.dosing ? 0.3 : 0.2;
  const gas = {};

  GASES.forEach(({ key }, i) => {
    const target = spiking ? SPIKE[key] : BASE[key] * lift;
    const next = state.gas[key] + (target - state.gas[key]) * rate + noise(4 + i, BASE[key] * 0.07);
    gas[key] = Math.max(0, next);
  });

  let { dosing, disinfectant, detergent } = state;
  let spike = Math.max(0, state.spike - 1);

  const exceeded = GASES.filter(({ key, limit }) => gas[key] >= limit);

  if (exceeded.length && !dosing) {
    const worst = exceeded[0];
    dosing = true;
    spike = 0;
    log.push([
      "critical",
      `Odor threshold exceeded: ${worst.label} at ${gas[worst.key].toFixed(worst.digits)} ${worst.unit}`,
    ]);
    log.push(["info", "Automatic deodorizer dosing started"]);
  } else if (dosing && GASES.every(({ key, limit }) => gas[key] < limit * 0.65)) {
    dosing = false;
    log.push(["ok", "Odor levels back to normal. Dosing stopped"]);
  }

  if (dosing) disinfectant -= 0.6;

  // Cleaning cycle
  let { cleaning, lastCleaned, liner } = state;
  let pumping = false;

  if (cleaning) {
    const stageKey = STAGES[cleaning.stage].key;

    pumping = stageKey !== "lock" && stageKey !== "unlock";
    if (stageKey === "wash") detergent -= 0.8;
    if (stageKey === "disinfect") disinfectant -= 0.8;

    let stage = cleaning.stage;
    let step = cleaning.step + 1;

    if (step >= STAGES[stage].ticks) {
      if (stageKey === "inspect") {
        liner = { score: 99, inspected: now };
        log.push(["ok", "Camera inspection complete. Chute lining in good condition"]);
      }

      stage += 1;
      step = 0;
    }

    if (stage >= STAGES.length) {
      cleaning = null;
      lastCleaned = now;
      doors = releaseDoors(doors, "cleaning");
      log.push(["ok", "Cleaning cycle complete. Intake doors unlocked"]);
    } else {
      if (stage !== cleaning.stage) log.push(["info", `Cleaning cycle: ${STAGES[stage].label}`]);
      cleaning = { stage, step };
    }
  }

  detergent = Math.max(0, detergent);
  disinfectant = Math.max(0, disinfectant);

  if (state.detergent >= 20 && detergent < 20) log.push(["warn", "Detergent tank below 20%"]);
  if (state.disinfectant >= 20 && disinfectant < 20) log.push(["warn", "Disinfectant tank below 20%"]);

  // Ambient conditions and water supply
  const temp = state.temp + ((pumping ? 25.6 : 27.4) - state.temp) * 0.15 + noise(7, 0.08);
  const humidity = state.humidity + ((pumping ? 88 : 61) - state.humidity) * 0.15 + noise(8, 0.4);
  const water = state.water + ((pumping ? 6.8 : 4.2) - state.water) * 0.5 + noise(9, 0.04);

  return {
    ...state,
    ...withEvents(state, now, log),
    now,
    doors,
    openings,
    fan,
    gas,
    spike,
    dosing,
    detergent,
    disinfectant,
    cleaning,
    lastCleaned,
    liner,
    temp,
    humidity,
    water,
    history: [...state.history.slice(1), gas],
  };
}

function reducer(state, action) {
  const { now } = action;

  switch (action.type) {
    case "tick":
      return tick(state, action);

    case "toggleLock": {
      const door = state.doors[action.floor];
      if (!canOperate(state, action.floor)) return state;

      const locked = !door.locked;

      return {
        ...state,
        ...withEvents(state, now, [
          ["info", `Floor ${action.floor} intake door ${locked ? "locked" : "unlocked"} by operator`],
        ]),
        doors: {
          ...state.doors,
          [action.floor]: { locked, reason: locked ? "manual" : null, open: 0 },
        },
      };
    }

    case "lockAll":
      if (FLOORS.every((floor) => state.doors[floor].locked)) return state;
      if (state.cleaning) return state;

      return {
        ...state,
        ...withEvents(state, now, [["info", "All intake doors locked by operator"]]),
        doors: mapDoors(state.doors, (door) =>
          door.locked ? door : { locked: true, reason: "manual", open: 0 }
        ),
      };

    case "unlockAll": {
      const unlockable = FLOORS.filter(
        (floor) => state.doors[floor].locked && canOperate(state, floor)
      );
      if (!unlockable.length) return state;

      return {
        ...state,
        ...withEvents(state, now, [["info", "Intake doors unlocked by operator"]]),
        doors: mapDoors(state.doors, (door, floor) =>
          unlockable.includes(floor) ? { ...door, locked: false, reason: null } : door
        ),
      };
    }

    case "startCleaning":
      if (state.cleaning || state.blockage) return state;

      return {
        ...state,
        ...withEvents(state, now, [["info", `Cleaning cycle started: ${STAGES[0].label}`]]),
        cleaning: { stage: 0, step: 0 },
        doors: mapDoors(state.doors, (door) =>
          door.locked ? door : { locked: true, reason: "cleaning", open: 0 }
        ),
      };

    case "blockage": {
      if (state.blockage || state.cleaning) return state;

      const { floor } = action;

      return {
        ...state,
        ...withEvents(state, now, [
          ["critical", `Blockage detected at the Floor ${floor} sensor`],
          ["info", floor === 5 ? "Floor 5 intake door locked" : `Intake doors locked on floors ${floor} to 5`],
        ]),
        blockage: floor,
        doors: mapDoors(state.doors, (door, doorFloor) =>
          doorFloor >= floor && !door.locked ? { locked: true, reason: "blockage", open: 0 } : door
        ),
      };
    }

    case "clearBlockage":
      if (!state.blockage) return state;

      return {
        ...state,
        ...withEvents(state, now, [["ok", "Blockage cleared. Intake doors unlocked"]]),
        blockage: null,
        doors: releaseDoors(state.doors, "blockage"),
      };

    case "odor":
      if (state.spike > 0 || state.dosing) return state;

      return {
        ...state,
        ...withEvents(state, now, [["warn", "Odor levels rising in the chute"]]),
        spike: 8,
      };

    case "fanFault":
      if (state.fan.fault) return state;

      return {
        ...state,
        ...withEvents(state, now, [["critical", "Exhaust fan fault: airflow lost"]]),
        fan: { ...state.fan, fault: true },
      };

    case "fanReset":
      if (!state.fan.fault) return state;

      return {
        ...state,
        ...withEvents(state, now, [["ok", "Exhaust fan restored"]]),
        fan: { ...state.fan, fault: false },
      };

    case "refill":
      return {
        ...state,
        ...withEvents(state, now, [["info", "Detergent and disinfectant tanks refilled"]]),
        detergent: 100,
        disinfectant: 100,
      };

    case "reset":
      return createState(now);

    default:
      return state;
  }
}

function describe(state) {
  const ratio = Math.max(...GASES.map(({ key, limit }) => state.gas[key] / limit));
  const air = ratio >= 1 || state.dosing ? "poor" : ratio >= 0.5 ? "elevated" : "good";

  const alarms = [];
  if (state.blockage) alarms.push(`Blockage at Floor ${state.blockage}`);
  if (state.fan.fault) alarms.push("Exhaust fan fault");
  if (air === "poor") alarms.push("Odor threshold exceeded");

  let cleaning = null;

  if (state.cleaning) {
    const { stage, step } = state.cleaning;
    const { key, ticks } = STAGES[stage];
    const done = STAGES.slice(0, stage).reduce((sum, item) => sum + item.ticks, 0) + step;
    const passes = ["rinse", "wash", "scrub", "disinfect", "inspect"];
    const pass = passes.indexOf(key);
    const travelled = (step + 1) / ticks;

    cleaning = {
      stage,
      key,
      label: STAGES[stage].label,
      progress: Math.min(1, (done + 1) / TOTAL_TICKS),
      spraying: pass >= 0,
      // The head goes down on one pass and back up on the next
      head: pass < 0 ? 0 : pass % 2 === 0 ? travelled : 1 - travelled,
    };
  }

  return {
    air,
    alarms,
    cleaning,
    status: alarms.length ? "alert" : state.cleaning ? "cleaning" : "normal",
    lockedCount: FLOORS.filter((floor) => state.doors[floor].locked).length,
  };
}

export function useChuteSim() {
  const [state, dispatch] = useReducer(reducer, null, () => createState(Date.now()));

  useEffect(() => {
    const timer = setInterval(() => {
      dispatch({
        type: "tick",
        now: Date.now(),
        rand: Array.from({ length: 10 }, () => Math.random()),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const actions = useMemo(() => {
    const send = (type, extra) => dispatch({ type, now: Date.now(), ...extra });

    return {
      toggleLock: (floor) => send("toggleLock", { floor }),
      lockAll: () => send("lockAll"),
      unlockAll: () => send("unlockAll"),
      startCleaning: () => send("startCleaning"),
      simulateBlockage: () =>
        send("blockage", { floor: BLOCKAGE_SENSORS[Math.random() < 0.5 ? 0 : 1] }),
      clearBlockage: () => send("clearBlockage"),
      simulateOdor: () => send("odor"),
      simulateFanFault: () => send("fanFault"),
      resetFan: () => send("fanReset"),
      refill: () => send("refill"),
      reset: () => send("reset"),
    };
  }, []);

  return { state, view: describe(state), actions };
}
