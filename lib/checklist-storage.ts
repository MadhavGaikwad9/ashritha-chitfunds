"use client";

const STORAGE_KEY = "ashritha-visit-checklist";
const CHANGE_EVENT = "ashritha-checklist-change";

export function readChecklist(): string[] {
  const value = window.localStorage.getItem(STORAGE_KEY);
  if (!value) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.error("Discarding an invalid saved visit checklist.", error);
    window.localStorage.removeItem(STORAGE_KEY);
    return [];
  }

  if (!Array.isArray(parsed)) {
    console.error("Discarding an invalid saved visit checklist.");
    window.localStorage.removeItem(STORAGE_KEY);
    return [];
  }

  return parsed.filter((item): item is string => typeof item === "string");
}

export function saveChecklist(items: string[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeChecklist(listener: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, listener);
  return () => window.removeEventListener(CHANGE_EVENT, listener);
}

export function addChecklistQuestion(question: string): void {
  const current = readChecklist();
  if (!current.includes(question)) saveChecklist([...current, question]);
}
