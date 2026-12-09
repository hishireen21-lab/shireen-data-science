"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import styles from "./ThemeSwitcher.module.scss";

const options = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

const subscribe = () => () => {};

export function ThemeSwitcher() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const { theme, setTheme } = useTheme();
  const active = mounted ? (options.find(({ value }) => theme === value)?.value ?? "dark") : undefined;

  return (
    <div className={styles.root} role="group" aria-label="Color theme">
      {options.map(({ value, label, Icon }) => {
        const isSelected = active === value;
        return (
          <button
            key={value}
            type="button"
            className={styles.tab}
            aria-label={`${label} theme`}
            aria-pressed={mounted ? isSelected : undefined}
            title={`${label} theme`}
            disabled={!mounted}
            onClick={() => setTheme(value)}
          >
            <Icon size={15} className={styles.icon} aria-hidden="true" />
            <span className={styles.label}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
