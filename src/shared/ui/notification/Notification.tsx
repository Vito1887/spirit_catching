import styles from "./Notification.module.scss";

type NotificationTone = "info" | "success" | "danger";

type Props = {
  message: string;
  tone?: NotificationTone;
  onClose?: () => void;
};

export function Notification({ message, tone = "info", onClose }: Props) {
  return (
    <div className={`${styles.notification} ${styles[tone]}`}>
      <span>{message}</span>
      {onClose ? (
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Закрыть уведомление"
        >
          x
        </button>
      ) : null}
    </div>
  );
}
