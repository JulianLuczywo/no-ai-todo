"use client";

import { useState } from "react";

type UseLocalStorage<T> = {
  storedValue: T;
  setValue: (value: T) => void;
};

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): UseLocalStorage<T> {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;

    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn("Failed to read from localStorage", error);
      return initialValue;
    }
  });

  const setValue = (newValue: T) => {
    try {
      setStoredValue(newValue);

      if (typeof window !== "undefined") {
        localStorage.setItem(key, JSON.stringify(newValue));
      }
    } catch (error) {
      console.warn("Failed to write to localStorage", error);
    }
  };

  return { storedValue, setValue };
}
