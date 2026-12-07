import type { dictionary } from "@/content/i18n";
export type { Locale } from "@/lib/types";
export type Dictionary = (typeof dictionary)["zh"] | (typeof dictionary)["en"];
