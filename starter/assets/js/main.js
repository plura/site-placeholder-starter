import './modal.js';
import './theme.js'; // OPTIONAL (2/2) — remove for an auto-only dark/light site (or both theme tiers, see base.css)
import './newsletter.js'; // OPTIONAL — remove if this project has no mailing-list signup

const { lucide } = window;

// Optional-chained because lucide comes from a CDN: if that request is blocked or fails,
// window.lucide is undefined and an unguarded call throws, aborting the rest of this module
// body — including whatever a project has wired up below. Missing icons should cost the icons.
lucide?.createIcons();

// Project-specific entrance animations / canvas backgrounds (GSAP, particles, etc.) are
// bespoke per client. They live in starter/custom/ — see starter/custom/README.md — and get wired up here:
//
//     import '../../starter/custom/js/intro.js';
//
// Keeping them out of starter/assets/ means a starter update never has to distinguish your code
// from its own.
