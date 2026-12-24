import { expect, test } from "vitest";
import { z } from "../../../../index.js";
import ar from "../../../locales/ar.js";

const message = (schema: z.ZodType, input: unknown) => schema.safeParse(input).error?.issues[0]?.message;

test("Arabic locale - type names in invalid_type errors", () => {
  z.config(ar());

  expect(message(z.number(), "abc")).toBe("مدخلات غير مقبولة: يفترض إدخال رقم، ولكن تم إدخال نص");
  expect(message(z.string(), 5)).toBe("مدخلات غير مقبولة: يفترض إدخال نص، ولكن تم إدخال رقم");
  expect(message(z.boolean(), [])).toBe("مدخلات غير مقبولة: يفترض إدخال قيمة منطقية، ولكن تم إدخال مصفوفة");
});

test("Arabic locale - too_big errors", () => {
  z.config(ar());

  expect(message(z.string().max(3), "abcde")).toBe("أكبر من اللازم: يفترض بالنص أن يحوي <= 3 أحرف");
  expect(message(z.array(z.string()).max(1), ["a", "b"])).toBe("أكبر من اللازم: يفترض بالمصفوفة أن تحوي <= 1 عناصر");
  expect(message(z.number().max(10), 15)).toBe("أكبر من اللازم: يفترض أن تكون القيمة <= 10");
  expect(message(z.number().lt(10), 15)).toBe("أكبر من اللازم: يفترض أن تكون القيمة < 10");
});

test("Arabic locale - too_small errors", () => {
  z.config(ar());

  expect(message(z.string().min(5), "abc")).toBe("أصغر من اللازم: يفترض بالنص أن يحوي >= 5 أحرف");
  expect(message(z.set(z.string()).min(2), new Set(["a"]))).toBe("أصغر من اللازم: يفترض بالمجموعة أن تحوي >= 2 عناصر");
  expect(message(z.number().min(10), 5)).toBe("أصغر من اللازم: يفترض أن تكون القيمة >= 10");
  expect(message(z.number().gt(10), 5)).toBe("أصغر من اللازم: يفترض أن تكون القيمة > 10");
});

test("Arabic locale - string formats", () => {
  z.config(ar());

  expect(message(z.base64(), "@@")).toBe("نَص بترميز base64 غير مقبول");
  expect(message(z.base64url(), "@@")).toBe("نَص بترميز base64url غير مقبول");
});
