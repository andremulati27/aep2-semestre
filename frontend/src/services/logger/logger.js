export function logClientError(scope, error, details = {}) {
  if (import.meta.env.DEV) {
    console.debug(`[${scope}]`, error, details);
  }
}

export function logClientWarning(scope, warning, details = {}) {
  if (import.meta.env.DEV) {
    console.debug(`[${scope}]`, warning, details);
  }
}
