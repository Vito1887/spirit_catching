import { z } from "zod";

type FetchJsonParams<TSchema extends z.ZodTypeAny> = {
  input: RequestInfo | URL;
  init?: RequestInit;
  schema: TSchema;
};

export async function fetchJson<TSchema extends z.ZodTypeAny>({
  input,
  init,
  schema,
}: FetchJsonParams<TSchema>): Promise<z.infer<TSchema>> {
  const response = await fetch(input, init);
  const contentType = response.headers.get("content-type");
  const payload = contentType?.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    const message =
      (payload && typeof payload.message === "string" && payload.message) ||
      "Не удалось выполнить запрос";
    throw new Error(message);
  }

  return schema.parse(payload);
}
