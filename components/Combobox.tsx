"use client";
import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";

export type Option = { value: string; color?: string; hint?: string };

/**
 * A dropdown where the field itself is the search box: type to filter,
 * arrow keys to move, Enter to pick, Escape to close.
 */
export function Combobox({
  label,
  name,
  options,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  name?: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const [hi, setHi] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  // Keep the text in step when the value is set from outside ("Ask about this").
  useEffect(() => setQuery(value), [value]);

  const q = query.trim().toLowerCase();
  const typing = q && q !== value.toLowerCase();
  const shown = typing ? options.filter((o) => `${o.value} ${o.hint ?? ""}`.toLowerCase().includes(q)) : options;

  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && close();
    addEventListener("pointerdown", off);
    return () => removeEventListener("pointerdown", off);
  });

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${hi}"]`)?.scrollIntoView({ block: "nearest" });
  }, [hi]);

  const pick = (v: string) => {
    onChange(v);
    setQuery(v);
    setOpen(false);
  };
  // Leaving the field: keep a typed exact match, otherwise go back to the chosen value.
  const close = () => {
    setOpen(false);
    const exact = options.find((o) => o.value.toLowerCase() === q);
    if (exact) pick(exact.value);
    else setQuery(value);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      const d = e.key === "ArrowDown" ? 1 : -1;
      setHi((h) => (shown.length ? (h + d + shown.length) % shown.length : 0));
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      if (shown[hi]) pick(shown[hi].value);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      close();
    } else if (e.key === "Tab" && open) {
      close();
    }
  };

  const active = open && shown[hi] ? `${id}-o${hi}` : undefined;

  return (
    <div ref={wrap} className="relative grid gap-1.5 text-sm font-semibold text-[#4e6157]">
      <label htmlFor={id}>{label}</label>
      <div className="relative">
        <input
          id={id}
          name={name}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={active}
          autoComplete="off"
          value={query}
          placeholder={placeholder}
          onFocus={(e) => { setOpen(true); setHi(0); e.currentTarget.select(); }}
          onClick={() => setOpen(true)}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setHi(0); }}
          onKeyDown={onKey}
          className="field pr-10 font-medium"
        />
        <svg aria-hidden="true" viewBox="0 0 14 9" className={`pointer-events-none absolute top-1/2 right-4 w-3.5 -translate-y-1/2 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <path d="M1 1l6 6 6-6" fill="none" stroke="#13261d" strokeWidth="2" />
        </svg>
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul
            ref={list}
            id={`${id}-list`}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full right-0 left-0 z-20 mt-1.5 max-h-[264px] origin-top overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white p-1.5 shadow-[0_24px_48px_-20px_rgb(15_42_32/0.45)]"
          >
            {shown.length === 0 && <li className="px-3 py-3 text-[15px] font-medium text-soft">No match. Pick “Not sure” or write it in the message.</li>}
            {shown.map((o, k) => (
              <li
                key={o.value}
                id={`${id}-o${k}`}
                data-i={k}
                role="option"
                aria-selected={o.value === value}
                onPointerMove={() => setHi(k)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => pick(o.value)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-[15px] font-medium text-ink ${k === hi ? "bg-mist" : ""}`}
              >
                <i className="size-2.5 flex-none rounded-full" style={{ background: o.color ?? "#c8d6ce" }} />
                <span className="flex-1">{o.value}</span>
                {o.value === value && <span aria-hidden="true" className="font-bold text-leaf">✓</span>}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
