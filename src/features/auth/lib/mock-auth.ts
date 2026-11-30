import { demoAccounts, demoPassword } from "@/mocks/auth";
import type { DemoRole } from "@/types/auth";

const emailKey = "volare.demo.email";
const sessionKey = "volare.demo.role";
const roles = Object.keys(demoAccounts) as DemoRole[];

export function authenticateDemo(email: string, password: string) {
  if (password !== demoPassword) return undefined;
  return roles.find((role) => demoAccounts[role].email === email.toLowerCase());
}

export function readRememberedEmail() {
  try {
    const email = localStorage.getItem(emailKey);
    return roles.some((role) => demoAccounts[role].email === email)
      ? email
      : null;
  } catch {
    return null;
  }
}

export function rememberDemoEmail(role?: DemoRole) {
  try {
    if (role) {
      localStorage.setItem(emailKey, demoAccounts[role].email);
    } else {
      localStorage.removeItem(emailKey);
    }
  } catch {
    // Access still works when the browser blocks storage.
  }
}

export function startDemoSession(role: DemoRole) {
  try {
    sessionStorage.setItem(sessionKey, role);
  } catch {
    // Demo routes are accessible when the browser blocks storage.
  }
}

export function clearDemoSession() {
  rememberDemoEmail();
  try {
    sessionStorage.removeItem(sessionKey);
  } catch {
    // There is no stored session to clear when storage is unavailable.
  }
}
