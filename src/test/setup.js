import '@testing-library/jest-dom'

// ── jsdom mocks ─────────────────────────────────────────────────────────
// Framer Motion viewport animations need IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor(callback) { this.callback = callback }
  observe()   { /* no-op */ }
  unobserve() { /* no-op */ }
  disconnect(){ /* no-op */ }
}

// MatchMedia mock for responsive hooks
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
})
