import { TRAIN } from "../../scripts/train-data.ts";
import { TRAIN2 } from "../../scripts/train-data-2.ts";
import { TRAIN3 } from "../../scripts/train-data-3.ts";

/** Every example clause the model was trained on. Also used to show "the closest clause I have seen". */
export const TRAIN_ALL: Record<string, string[]> = Object.fromEntries(Object.keys(TRAIN).map((k) => [k, [...TRAIN[k], ...(TRAIN2[k] ?? []), ...(TRAIN3[k] ?? [])]]));
export const EXAMPLES = Object.entries(TRAIN_ALL).flatMap(([label, list]) => list.map((text) => ({ label, text })));
