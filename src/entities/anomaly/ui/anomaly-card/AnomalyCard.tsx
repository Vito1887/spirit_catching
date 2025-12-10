import { Anomaly } from "../../model/types";
import styles from "./AnomalyCard.module.scss";

type Props = {
  anomaly: Anomaly;
  onCapture: (id: string) => void;
  disabled?: boolean;
  isLoading?: boolean;
};

const threatClassMap: Record<Anomaly["threatLevel"], string> = {
  Low: styles.levelLow,
  Elevated: styles.levelElevated,
  High: styles.levelHigh,
  Critical: styles.levelCritical,
};

const statusLabel: Record<Anomaly["status"], string> = {
  Active: "Активен",
  Captured: "Пойман",
};

export function AnomalyCard({
  anomaly,
  onCapture,
  disabled,
  isLoading,
}: Props) {
  const cardStateClass =
    anomaly.status === "Captured" ? styles.cardCaptured : "";

  return (
    <article className={`${styles.card} ${cardStateClass}`}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>Имя</p>
          <h3 className={styles.title}>{anomaly.name}</h3>
        </div>
        <div
          className={`${styles.threatBadge} ${
            threatClassMap[anomaly.threatLevel]
          }`}
        >
          {anomaly.threatLevel}
        </div>
      </header>

      <dl className={styles.meta}>
        <div>
          <dt>Локация</dt>
          <dd>{anomaly.location}</dd>
        </div>
        <div>
          <dt>Статус</dt>
          <dd className={styles.status}>{statusLabel[anomaly.status]}</dd>
        </div>
      </dl>

      <button
        type="button"
        className={styles.captureButton}
        onClick={() => onCapture(anomaly.id)}
        disabled={anomaly.status === "Captured" || disabled}
      >
        {isLoading ? "Захват..." : "Capture"}
      </button>
    </article>
  );
}
