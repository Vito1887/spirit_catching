import { EventEmitter } from "node:events";
import {
  Anomaly,
  AnomalyStatus,
  StatusEvent,
  ThreatLevel,
  ThreatLevelEvent,
} from "@/entities/anomaly/model/types";

type AnomalyEvents = {
  "threat-level-changed": ThreatLevelEvent;
  "status-changed": StatusEvent;
};

class TypedEmitter extends EventEmitter {
  override on<K extends keyof AnomalyEvents>(
    eventName: K,
    listener: (event: AnomalyEvents[K]) => void
  ): this {
    return super.on(eventName, listener);
  }

  override off<K extends keyof AnomalyEvents>(
    eventName: K,
    listener: (event: AnomalyEvents[K]) => void
  ): this {
    return super.off(eventName, listener);
  }

  emitTyped<K extends keyof AnomalyEvents>(
    eventName: K,
    payload: AnomalyEvents[K]
  ) {
    this.emit(eventName, payload);
  }
}

const anomalyEmitter = new TypedEmitter();

const threatLevels: ThreatLevel[] = ["Low", "Elevated", "High", "Critical"];

const initialAnomalies: Anomaly[] = [
  {
    id: "kitsune",
    name: "Kitsune",
    location: "Сибуя",
    threatLevel: "High",
    status: "Active",
  },
  {
    id: "tengu",
    name: "Tengu",
    location: "Синдзюку",
    threatLevel: "Elevated",
    status: "Active",
  },
  {
    id: "noppera-bo",
    name: "Noppera-bō",
    location: "Акихабара",
    threatLevel: "Low",
    status: "Active",
  },
  {
    id: "rokurokubi",
    name: "Rokurokubi",
    location: "Суміда",
    threatLevel: "Critical",
    status: "Active",
  },
  {
    id: "akenome",
    name: "Akenome",
    location: "Минато",
    threatLevel: "High",
    status: "Active",
  },
];

const anomalies = new Map(initialAnomalies.map((item) => [item.id, item]));

let simulationStarted = false;

const pickRandomThreat = (current: ThreatLevel) => {
  const alternatives = threatLevels.filter((level) => level !== current);
  return alternatives[Math.floor(Math.random() * alternatives.length)];
};

const pickRandomAnomaly = () => {
  const active = Array.from(anomalies.values()).filter(
    (item) => item.status === "Active"
  );
  if (!active.length) {
    return null;
  }
  return active[Math.floor(Math.random() * active.length)];
};

const runSimulationTick = () => {
  const target = pickRandomAnomaly();
  if (!target) {
    return;
  }
  const nextLevel = pickRandomThreat(target.threatLevel);
  target.threatLevel = nextLevel;
  anomalies.set(target.id, target);
  anomalyEmitter.emitTyped("threat-level-changed", {
    id: target.id,
    threatLevel: nextLevel,
  });
};

const ensureSimulation = () => {
  if (simulationStarted) {
    return;
  }
  simulationStarted = true;
  setInterval(runSimulationTick, 5000);
};

export const getAnomalies = () => Array.from(anomalies.values());

export const captureAnomaly = (id: string): Anomaly => {
  const entity = anomalies.get(id);
  if (!entity) {
    throw new Error("Дух не найден");
  }
  if (entity.status === "Captured") {
    return entity;
  }
  if (Math.random() < 0.3) {
    throw new Error("Дух сорвался, повторите операцию");
  }
  const updated: Anomaly = {
    ...entity,
    status: "Captured",
  };
  anomalies.set(id, updated);
  anomalyEmitter.emitTyped("status-changed", { id, status: updated.status });
  return updated;
};

export const setStatus = (id: string, status: AnomalyStatus) => {
  const entity = anomalies.get(id);
  if (!entity) return;
  const updated = { ...entity, status };
  anomalies.set(id, updated);
  anomalyEmitter.emitTyped("status-changed", { id, status });
};

export const getAnomalyEmitter = () => anomalyEmitter;
export const ensureAnomalySimulation = ensureSimulation;
