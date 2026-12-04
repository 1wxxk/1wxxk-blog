// Keep the standalone portal bootstrap in sync (covered by a regression test).
export const tabThemeBootstrap = `(function () {
  var key = "theme";
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var root = document.documentElement;
  var mode;
  function valid(value) { return value === "light" || value === "dark" || value === "system"; }
  function read(storage) { try { return window[storage].getItem(key); } catch (_) { return null; } }
  function write(storage, value) { try { window[storage].setItem(key, value); } catch (_) {} }
  function get() {
    var tab = read("sessionStorage");
    if (valid(tab)) return tab;
    if (valid(mode)) return mode;
    var saved = read("localStorage");
    if (!valid(saved) && location.protocol === "file:") {
      try { saved = JSON.parse(localStorage.getItem("mycheongyak_portal_state_v1") || "{}").theme; } catch (_) {}
    }
    mode = valid(saved) ? saved : "system";
    write("sessionStorage", mode);
    return mode;
  }
  function resolved() { var current = get(); return current === "system" ? (media.matches ? "dark" : "light") : current; }
  function apply() {
    var theme = resolved();
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    root.style.colorScheme = theme;
    root.dataset.themeMode = get();
    window.dispatchEvent(new Event("tab-theme-change"));
  }
  function set(value) {
    if (!valid(value)) return;
    mode = value;
    write("sessionStorage", value);
    write("localStorage", value);
    apply();
  }
  window.__tabTheme = { get: get, resolved: resolved, apply: apply, set: set };
  apply();
  media.addEventListener("change", function () { if (get() === "system") apply(); });
  window.addEventListener("pageshow", apply);
})();`;
