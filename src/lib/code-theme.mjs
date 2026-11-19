import { bundledThemes, codeToHtml } from "shiki";

// One Dark Vivid palette (Mark Skelton, ISC):
// https://github.com/one-dark/vscode-one-dark-theme/blob/main/generator/theme/colors.ts
// Reuse Shiki's One Dark grammar scopes and adapt the palette without altering code.
const vivid = {
  "#e06c75": "#ef596f",
  "#56b6c2": "#2bbac5",
  "#abb2bf": "#bbbbbb",
  "#98c379": "#89ca78",
  "#c678dd": "#d55fde",
  "#5c6370": "#929ba7",
};

let themePromise;
export function getCodeTheme() {
  return (themePromise ??= bundledThemes["one-dark-pro"]().then(
    ({ default: theme }) => {
      const replace = (value) =>
        typeof value === "string"
          ? (vivid[value.toLowerCase()] ?? value)
          : value;
      return {
        ...theme,
        name: "one-dark-vivid",
        colors: Object.fromEntries(
          Object.entries(theme.colors ?? {}).map(([key, value]) => [
            key,
            replace(value),
          ]),
        ),
        tokenColors: (theme.tokenColors ?? []).map((rule) => ({
          ...rule,
          settings: {
            ...rule.settings,
            ...(rule.settings.foreground
              ? { foreground: replace(rule.settings.foreground) }
              : {}),
            ...(rule.settings.background
              ? { background: replace(rule.settings.background) }
              : {}),
          },
        })),
      };
    },
  ));
}

export async function highlightCode(code, language = "text") {
  const theme = await getCodeTheme();
  try {
    return await codeToHtml(code, { lang: language, theme });
  } catch {
    return codeToHtml(code, { lang: "text", theme });
  }
}
