/**
 * Centralised GSAP plugin registration.
 *
 * Call this once at the app boundary (RootLayout / SmoothScroll) rather than
 * calling gsap.registerPlugin() in every component that uses ScrollTrigger.
 * GSAP guards against double-registration internally, but the extra function
 * calls still add overhead during hydration.
 *
 * Import-order note: this module must be imported before any component that
 * uses ScrollTrigger so that the plugin is available when those components
 * mount.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsapPlugins() {
  if (registered) return;
  registered = true;
  gsap.registerPlugin(ScrollTrigger);
}
