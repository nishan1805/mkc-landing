"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "./shared";

type Props = {
  name: "currentClass" | "course";
  label: string;
  placeholder: string;
  options: readonly string[];
  initialValue?: string;
  invalid?: boolean;
  error: ReactNode;
  onValidate: (invalid: boolean) => void;
};

export default function LeadSelect({
  name, label, placeholder, options, initialValue = "", invalid, error, onValidate,
}: Props) {
  const field = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listbox = useRef<HTMLUListElement>(null);
  const [value, setValue] = useState(initialValue);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState<{ above: boolean; maxHeight: number } | null>(null);
  const open = placement !== null;
  const id = `lead-${name}`;
  const menuId = `${id}-options`;

  const measureMenu = useCallback(() => {
    const rect = trigger.current?.getBoundingClientRect();
    if (!rect) return null;
    const viewport = window.visualViewport;
    const top = Math.max(viewport?.offsetTop ?? 0, document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0);
    const bottom = (viewport?.offsetTop ?? 0) + (viewport?.height ?? window.innerHeight);
    const below = bottom - rect.bottom - 12;
    const above = rect.top - top - 12;
    const menuHeight = options.length * 40 + 2;
    const flip = below < menuHeight && above > below;
    return { above: flip, maxHeight: Math.max(0, Math.min(240, flip ? above : below)) };
  }, [options.length]);

  useEffect(() => {
    if (!open) return;

    function reposition() {
      setPlacement(measureMenu());
    }

    function closeOutside(event: PointerEvent) {
      if (!field.current?.contains(event.target as Node)) setPlacement(null);
    }

    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, { passive: true });
    const viewport = window.visualViewport;
    viewport?.addEventListener("resize", reposition);
    viewport?.addEventListener("scroll", reposition);

    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition);
      viewport?.removeEventListener("resize", reposition);
      viewport?.removeEventListener("scroll", reposition);
    };
  }, [open, measureMenu]);

  useEffect(() => {
    const menu = listbox.current;
    const option = menu?.children[active] as HTMLElement | undefined;
    if (!menu || !option) return;
    const { offsetTop, offsetHeight } = option;
    if (offsetTop < menu.scrollTop) menu.scrollTop = offsetTop;
    else if (offsetTop + offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTop = offsetTop + offsetHeight - menu.clientHeight;
    }
  }, [active, open]);

  function showMenu(key?: string) {
    const last = options.length - 1;
    const selected = options.indexOf(value);
    if (key === "Home") setActive(0);
    else if (key === "End") setActive(last);
    else setActive(selected < 0 ? (key === "ArrowUp" ? last : 0) : selected);
    trigger.current?.focus({ preventScroll: true });
    setPlacement(measureMenu());
  }

  function closeMenu() {
    trigger.current?.focus({ preventScroll: true });
    setPlacement(null);
  }

  function choose(index: number) {
    setValue(options[index]);
    onValidate(false);
    closeMenu();
  }

  function move(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown": setActive((index) => Math.min(last, index + 1)); break;
      case "ArrowUp": setActive((index) => Math.max(0, index - 1)); break;
      case "Home": setActive(0); break;
      case "End": setActive(last); break;
      case "Enter":
      case " ": choose(active); break;
      case "Escape": closeMenu(); break;
      default: return;
    }
    event.preventDefault();
  }

  const showError = invalid && !value;

  return (
    <div className="lead-select" ref={field} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        setPlacement(null);
        if (!event.relatedTarget?.matches(".submit")) onValidate(!value);
      }
    }}>
      <label htmlFor={id} id={`${id}-label`}>
        <span>{label} <span className="req" aria-hidden="true">*</span></span>
      </label>
      <div className="select-wrap">
        <button
          id={id}
          ref={trigger}
          type="button"
          className={`select-trigger${value ? "" : " is-placeholder"}`}
          role="combobox"
          aria-required="true"
          aria-activedescendant={open ? `${menuId}-${active}` : undefined}
          aria-labelledby={`${id}-label ${id}-value`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          aria-invalid={showError || undefined}
          aria-describedby={showError ? `${id}-error` : undefined}
          onClick={() => open ? closeMenu() : showMenu()}
          onKeyDown={(event) => {
            if (open) move(event);
            else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
              event.preventDefault();
              showMenu(event.key);
            }
          }}
        >
          <span id={`${id}-value`}>{value || placeholder}</span>
        </button>
        <Icon name="caret-down" size={24} />
        <input type="hidden" name={name} value={value} />
        {placement && (
          <ul
            id={menuId}
            ref={listbox}
            className={`select-menu${placement.above ? " above" : ""}`}
            style={{ maxHeight: placement.maxHeight }}
            role="listbox"
            aria-labelledby={`${id}-label`}
          >
            {options.map((option, index) => (
              <li
                key={option}
                id={`${menuId}-${index}`}
                role="option"
                aria-selected={option === value}
                className={index === active ? "active" : undefined}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(index)}
              >{option}</li>
            ))}
          </ul>
        )}
      </div>
      {showError && error}
    </div>
  );
}
