let navigationGuard = null;

export function setNavigationGuard(guard) {
  navigationGuard = typeof guard === 'function' ? guard : null;
}

export function confirmNavigation(path) {
  return navigationGuard ? navigationGuard(path) : true;
}
