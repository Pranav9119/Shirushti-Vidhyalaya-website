import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility to merge tailwind classes properly
 * @param {...(string | undefined | null | false)} inputs 
 * @returns {string} merged classes
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
