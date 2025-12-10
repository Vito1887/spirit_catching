import { AnomalyList } from "@/widgets/anomaly-list/ui/AnomalyList";
import styles from "./MonitoringPage.module.scss";

export function MonitoringPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.badge}>Tokyo HQ / Control Room</p>
        <h1>Дашборд мониторинга ёкаев</h1>
        <p>
          Отслеживайте всплески духовной энергии в реальном времени и мгновенно
          направляйте группы зачистки в горячие точки города.
        </p>
      </section>

      <AnomalyList />
    </div>
  );
}
