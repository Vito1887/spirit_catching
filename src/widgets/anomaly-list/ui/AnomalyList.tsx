"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAnomalies } from "@/entities/anomaly/api";
import { anomalyKeys } from "@/entities/anomaly/model/keys";
import { Anomaly } from "@/entities/anomaly/model/types";
import { AnomalyCard } from "@/entities/anomaly/ui/anomaly-card/AnomalyCard";
import { useCaptureAnomaly } from "@/features/capture-anomaly/model/useCaptureAnomaly";
import { Notification } from "@/shared/ui/notification/Notification";
import { useAnomalyStream } from "../model/useAnomalyStream";
import styles from "./AnomalyList.module.scss";

type NotificationState = {
  message: string;
  tone: "success" | "danger" | "info";
};

const streamLabel: Record<ReturnType<typeof useAnomalyStream>, string> = {
  connecting: "Подключение",
  open: "Активен",
  closed: "Отключен",
};

export function AnomalyList() {
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [notification, setNotification] = useState<NotificationState | null>(
    null
  );
  const streamState = useAnomalyStream();

  const query = useQuery({
    queryKey: anomalyKeys.list(),
    queryFn: getAnomalies,
    refetchOnMount: true,
  });

  const captureMutation = useCaptureAnomaly({
    onError: (message) => {
      setNotification({ message, tone: "danger" });
    },
    onSuccess: (message) => {
      setNotification({ message, tone: "success" });
    },
  });

  const handleCapture = (id: string) => {
    setPendingId(id);
    captureMutation.mutate(id, {
      onSettled: () => {
        setPendingId((current) => (current === id ? null : current));
      },
    });
  };

  useEffect(() => {
    if (!notification) {
      return;
    }
    const timeout = setTimeout(() => setNotification(null), 4000);
    return () => clearTimeout(timeout);
  }, [notification]);

  const renderState = (text: string) => (
    <div className={styles.state}>{text}</div>
  );

  if (query.isPending) {
    return renderState("Загружаем список духов…");
  }

  if (query.isError) {
    return renderState("Ошибка загрузки данных. Попробуйте обновить страницу.");
  }

  const items = query.data?.items ?? [];

  return (
    <section className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <p className={styles.kicker}>Оперативный обзор</p>
          <h2>Активность духов</h2>
        </div>
        <div
          className={`${styles.streamState} ${styles[streamState]}`}
          aria-live="polite"
        >
          Поток событий: {streamLabel[streamState]}
        </div>
      </div>

      {notification ? (
        <Notification
          message={notification.message}
          tone={notification.tone}
          onClose={() => setNotification(null)}
        />
      ) : null}

      <div className={styles.grid}>
        {items.map((anomaly: Anomaly) => (
          <AnomalyCard
            key={anomaly.id}
            anomaly={anomaly}
            onCapture={handleCapture}
            disabled={
              captureMutation.isPending &&
              pendingId !== null &&
              pendingId !== anomaly.id
            }
            isLoading={pendingId === anomaly.id && captureMutation.isPending}
          />
        ))}
      </div>
    </section>
  );
}
