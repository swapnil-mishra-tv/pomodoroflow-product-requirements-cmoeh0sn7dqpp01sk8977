// Auto-injected runtime error reporter — sends errors to parent frame via postMessage
interface OswaldError {
  type: string;
  message: string;
  file?: string;
  line?: number;
  stack?: string;
}

const errors: OswaldError[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

function flush() {
  if (errors.length === 0) return;
  const batch = errors.splice(0);
  try {
    window.parent.postMessage({ type: 'oswald-runtime-error', errors: batch }, '*');
  } catch { /* ignore if no parent */ }
}

function report(err: OswaldError) {
  errors.push(err);
  if (timer) clearTimeout(timer);
  timer = setTimeout(flush, 500);
}

window.onerror = (msg, source, line, _col, error) => {
  report({ type: 'uncaught-exception', message: String(msg), file: source ?? undefined, line: line ?? undefined, stack: error?.stack });
};

window.onunhandledrejection = (ev: PromiseRejectionEvent) => {
  const r = ev.reason;
  report({ type: 'unhandled-rejection', message: r?.message ?? String(r), stack: r?.stack });
};
