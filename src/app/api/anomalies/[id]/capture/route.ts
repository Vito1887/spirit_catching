import { NextResponse } from "next/server";
import { z } from "zod";
import { captureAnomaly, ensureAnomalySimulation } from "@/server/anomalyStore";

const ParamsSchema = z.object({
  id: z.string().min(1),
});

export function POST(_request: Request, context: { params: { id: string } }) {
  ensureAnomalySimulation();
  const parsed = ParamsSchema.safeParse(context.params);

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Некорректный идентификатор духа" },
      { status: 400 }
    );
  }

  try {
    const item = captureAnomaly(parsed.data.id);
    return NextResponse.json({
      item,
      message: `Отряд успешно захватил духа ${item.name}`,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Не удалось выполнить операцию захвата",
      },
      { status: 500 }
    );
  }
}
