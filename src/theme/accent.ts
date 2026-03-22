import type { Accent } from "../types";
import { theme } from "./tokens";

export function accentStyle(accent: Accent) {
  switch (accent) {
    case "pink":
      return { backgroundColor: theme.colors.pink };
    case "mint":
      return { backgroundColor: theme.colors.mint };
    case "butter":
      return { backgroundColor: theme.colors.butter };
    case "sky":
      return { backgroundColor: theme.colors.sky };
    default:
      return { backgroundColor: theme.colors.paper };
  }
}
