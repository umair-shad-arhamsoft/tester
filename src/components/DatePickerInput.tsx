"use client";

import {
  Children,
  createContext,
  isValidElement,
  memo,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import * as SelectPrimitive from "@radix-ui/react-select";
import { DayPicker, type DropdownProps } from "react-day-picker";
import { format, parse, isValid } from "date-fns";
import "react-day-picker/dist/style.css";

type CaptionSelectOption = { value: string; label: string };

const DatePickerPopoverContext = createContext({ maxDropdownHeight: 252 });

const CAPTION_DROPDOWN_HEIGHT_RATIO = 0.9;

function parseCaptionSelectOptions(children: ReactNode): CaptionSelectOption[] {
  const options: CaptionSelectOption[] = [];
  Children.forEach(children, (child) => {
    if (!isValidElement(child) || child.type !== "option") return;
    const props = child.props as {
      value?: string | number;
      children?: ReactNode;
    };
    options.push({
      value: String(props.value ?? ""),
      label: String(props.children ?? ""),
    });
  });
  return options;
}

const CaptionSelectChevron = memo(function CaptionSelectChevron(): JSX.Element {
  return (
    <svg
      className="pointer-events-none shrink-0 text-[#6a7282]"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

function CalendarCaptionDropdown({
  name,
  caption,
  children,
  className,
  style,
  value,
  onChange,
  "aria-label": ariaLabel,
}: DropdownProps): JSX.Element {
  const { maxDropdownHeight } = useContext(DatePickerPopoverContext);
  const [open, setOpen] = useState(false);
  const options = useMemo(() => {
    const parsed = parseCaptionSelectOptions(children);
    if (name !== "years") return parsed;
    const numericYears = parsed
      .map((option) => Number(option.value))
      .filter((year) => !Number.isNaN(year));
    const yearSpan = numericYears.length > 0
      ? Math.max(...numericYears) - Math.min(...numericYears)
      : 0;
    // Preferred start date (current + next year): current year on top, future below
    if (yearSpan <= 1) return parsed;
    return [...parsed].reverse();
  }, [children, name]);
  const stringValue = String(value ?? "");
  const selectedLabel =
    options.find((option) => option.value === stringValue)?.label
    ?? String(caption ?? "");

  const handleValueChange = useCallback(
    (next: string) => {
      if (!onChange) return;
      onChange({
        target: { value: next, name },
      } as React.ChangeEvent<HTMLSelectElement>);
    },
    [name, onChange],
  );

  return (
    <div
      className={className}
      style={{ ...style, pointerEvents: "auto" }}
      data-calendar-caption-select=""
    >
      <SelectPrimitive.Root
        value={stringValue}
        onValueChange={handleValueChange}
        open={open}
        onOpenChange={setOpen}
      >
        <SelectPrimitive.Trigger
          className={`calendar-caption-select-trigger touch-manipulation${
            name === "months" ? " calendar-caption-select-trigger--month" : ""
          }${name === "years" ? " calendar-caption-select-trigger--year" : ""}`}
          aria-label={ariaLabel}
          data-calendar-caption-select=""
          data-caption-select={name}
        >
          <span className="pointer-events-none calendar-caption-select-label">{selectedLabel}</span>
          <CaptionSelectChevron />
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            className={`join-us-select-menu calendar-caption-select-menu${
              name === "months" ? " calendar-caption-select-menu--month" : ""
            }${name === "years" ? " calendar-caption-select-menu--year" : ""}`}
            position="popper"
            sideOffset={4}
            collisionPadding={12}
            data-calendar-caption-select=""
            data-caption-select={name}
            style={{ maxHeight: maxDropdownHeight }}
          >
            <SelectPrimitive.Viewport
              className="join-us-select-viewport calendar-caption-select-viewport"
              style={{ maxHeight: Math.max(120, maxDropdownHeight - 8) }}
            >
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  textValue={option.label}
                  className="join-us-select-item calendar-caption-select-item"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  );
}

function isDatePickerInteractionTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return !!target.closest(
    "[data-calendar-caption-select], [data-radix-select-content], [data-radix-popper-content-wrapper]",
  );
}

interface DatePickerInputProps {
  value: string; // YYYY-MM-DD or ""
  onChange: (value: string) => void;
  hasError?: boolean;
  disabled?: boolean;
  placeholder?: string;
  max?: string; // YYYY-MM-DD — dates after this are disabled
  min?: string; // YYYY-MM-DD — dates before this are disabled
  inputClassName?: string;
  dataFormField?: string;
}

const POPOVER_WIDTH = 296;
const POPOVER_GAP = 4;
const POPOVER_HEIGHT_FALLBACK = 310;

function parseDateStr(str: string | undefined): Date | undefined {
  if (!str) return undefined;
  const d = parse(str, "yyyy-MM-dd", new Date());
  return isValid(d) ? d : undefined;
}

export function DatePickerInput({
  value,
  onChange,
  hasError = false,
  disabled = false,
  placeholder = "Select date",
  max,
  min,
  inputClassName,
  dataFormField,
}: DatePickerInputProps): JSX.Element {
  const popoverId = useId();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [month, setMonth] = useState<Date>(() => new Date());
  const containerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [popoverStyle, setPopoverStyle] = useState<React.CSSProperties>({});
  const [maxDropdownHeight, setMaxDropdownHeight] = useState(252);

  const selected = parseDateStr(value);
  const maxDate = parseDateStr(max);
  const minDate = parseDateStr(min);

  const displayValue = selected ? format(selected, "MM/dd/yyyy") : "";

  const { fromYear, toYear } = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return {
      fromYear: minDate?.getFullYear() ?? currentYear - 80,
      toYear: maxDate?.getFullYear() ?? currentYear,
    };
  }, [minDate, maxDate]);

  const positionPopover = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const measuredHeight = popoverRef.current?.getBoundingClientRect().height ?? 0;
    const popoverHeight = measuredHeight > 0 ? measuredHeight : POPOVER_HEIGHT_FALLBACK;
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    let top: number;
    if (spaceBelow >= popoverHeight + POPOVER_GAP) {
      top = rect.bottom + POPOVER_GAP;
    } else if (spaceAbove >= popoverHeight + POPOVER_GAP) {
      top = rect.top - popoverHeight - POPOVER_GAP;
    } else if (spaceAbove > spaceBelow) {
      top = Math.max(12, rect.top - popoverHeight - POPOVER_GAP);
    } else {
      top = rect.bottom + POPOVER_GAP;
    }

    const left = Math.max(
      12,
      Math.min(rect.left, window.innerWidth - POPOVER_WIDTH - 12),
    );
    setPopoverStyle({
      position: "fixed",
      top,
      left,
      width: POPOVER_WIDTH,
      maxWidth: "calc(100vw - 24px)",
      boxSizing: "border-box",
      zIndex: 9995,
    });

    if (popoverRef.current) {
      const popoverRect = popoverRef.current.getBoundingClientRect();
      const captionEl = popoverRef.current.querySelector(".rdp-caption");
      const captionBottom = captionEl?.getBoundingClientRect().bottom
        ?? popoverRect.top + 56;
      const spaceBelowCaption = Math.max(
        120,
        popoverRect.bottom - captionBottom - 12,
      );
      setMaxDropdownHeight(
        Math.floor(spaceBelowCaption * CAPTION_DROPDOWN_HEIGHT_RATIO),
      );
    }
  }, []);

  const handleOpen = () => {
    if (disabled) return;
    setMonth(selected ?? minDate ?? maxDate ?? new Date());
    setOpen((o) => !o);
  };

  const handleSelect = (day: Date | undefined) => {
    if (!day) return;
    onChange(format(day, "yyyy-MM-dd"));
    setOpen(false);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    positionPopover();
  }, [open, month, positionPopover]);

  useEffect(() => {
    if (!open) return;
    const handlePointerOutside = (e: PointerEvent) => {
      if (isDatePickerInteractionTarget(e.target)) return;
      if (
        containerRef.current?.contains(e.target as Node) ||
        popoverRef.current?.contains(e.target as Node)
      ) {
        return;
      }
      setOpen(false);
    };
    let scrollRaf: number | null = null;
    const handleScroll = () => {
      if (scrollRaf !== null) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = null;
        positionPopover();
      });
    };
    document.addEventListener("pointerdown", handlePointerOutside);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleScroll);
    return () => {
      document.removeEventListener("pointerdown", handlePointerOutside);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
      if (scrollRaf !== null) {
        window.cancelAnimationFrame(scrollRaf);
      }
    };
  }, [open, positionPopover]);

  const disabledMatcher: ((date: Date) => boolean)[] = [];
  if (maxDate) disabledMatcher.push((d) => d > maxDate);
  if (minDate) disabledMatcher.push((d) => d < minDate);

  const baseInputCls =
    inputClassName ??
    `h-[52px] w-full rounded-[14px] border-2 px-[16px] font-['Inter',sans-serif] text-[14px] lg:text-[16px] text-[#0a0a0a] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af]`;

  const popover = open && mounted ? createPortal(
    <div
      ref={popoverRef}
      id={popoverId}
      style={popoverStyle}
      className="date-picker-popover rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0px_4px_24px_rgba(0,0,0,0.12)]"
    >
      <style>{`
            .date-picker-popover {
              overflow: hidden;
            }
            .date-picker-popover .rdp {
              --rdp-cell-size: 36px;
              --rdp-caption-font-size: 14px;
              --rdp-accent-color: #bc0000;
              --rdp-background-color: #f3f4f6;
              margin: 0;
              padding: 12px;
            }
            .date-picker-popover .rdp-month {
              margin: 0;
            }
            .date-picker-popover .rdp-caption {
              margin-bottom: 8px;
            }
            .date-picker-popover .rdp-caption_dropdowns {
              gap: 6px;
              align-items: center;
            }
            .date-picker-popover .rdp-dropdown_month,
            .date-picker-popover .rdp-dropdown_year {
              position: relative;
            }
            .calendar-caption-select-trigger {
              display: inline-flex;
              align-items: center;
              justify-content: space-between;
              gap: 4px;
              box-sizing: border-box;
              height: 28px;
              min-width: 0;
              padding: 0 8px;
              border: 1.5px solid #e5e7eb;
              border-radius: 10px;
              background: #ffffff;
              font-family: 'Inter', sans-serif;
              font-size: 13px;
              font-weight: 600;
              color: #0a0a0a;
              cursor: pointer;
              outline: none;
              transition: border-color 0.15s ease, box-shadow 0.15s ease;
            }
            .calendar-caption-select-trigger--month {
              width: 8.25rem;
              min-width: 8.25rem;
              max-width: 8.25rem;
            }
            .calendar-caption-select-trigger--year {
              width: 4.75rem;
              min-width: 4.75rem;
              max-width: 4.75rem;
            }
            .calendar-caption-select-label {
              flex: 1 1 auto;
              min-width: 0;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              text-align: left;
            }
            .calendar-caption-select-trigger:hover {
              border-color: #d1d5db;
            }
            .calendar-caption-select-trigger:focus-visible {
              border-color: #9ca3af;
              box-shadow: 0 0 0 1px #9ca3af;
            }
            .calendar-caption-select-menu {
              z-index: 10050 !important;
              box-sizing: border-box;
              overflow: hidden;
              width: var(--radix-select-trigger-width) !important;
              min-width: var(--radix-select-trigger-width) !important;
            }
            .calendar-caption-select-menu--month {
              min-width: 8.25rem !important;
              width: 8.25rem !important;
            }
            .calendar-caption-select-menu--year {
              min-width: 4.75rem !important;
              width: 4.75rem !important;
            }
            .calendar-caption-select-viewport,
            .calendar-caption-select-menu [data-radix-select-viewport] {
              box-sizing: border-box;
              width: 100% !important;
              min-width: 100% !important;
              max-width: 100% !important;
              padding: 4px !important;
              overflow-x: hidden !important;
              overflow-y: auto !important;
              scrollbar-gutter: auto !important;
            }
            .calendar-caption-select-item {
              box-sizing: border-box;
              display: flex;
              width: 100%;
              min-height: 36px;
              padding: 8px 12px;
              font-size: 13px;
              border-radius: 8px;
            }
            .calendar-caption-select-item[data-highlighted]:not([data-state="checked"]) {
              background-color: #f3f4f6;
              color: #0a0a0a;
            }
            .calendar-caption-select-item[data-state="checked"],
            .calendar-caption-select-item[data-state="checked"][data-highlighted] {
              background-color: #fef2f2;
              color: #0a0a0a;
              font-weight: 500;
            }
            .calendar-caption-select-item [data-radix-select-item-text] {
              overflow: visible;
              text-overflow: clip;
              white-space: nowrap;
            }
            .date-picker-popover .rdp-nav_button {
              width: 28px;
              height: 28px;
            }
            .date-picker-popover .rdp-head_cell {
              font-family: 'Inter', sans-serif;
              font-size: 11px;
              font-weight: 500;
              color: #6a7282;
              text-transform: uppercase;
            }
            .date-picker-popover .rdp-day {
              font-family: 'Inter', sans-serif;
              font-size: 13px;
              border-radius: 8px;
            }
            .date-picker-popover .rdp-day_selected,
            .date-picker-popover .rdp-day_selected:hover {
              background-color: #bc0000;
              color: white;
            }
            .date-picker-popover .rdp-day:hover:not(.rdp-day_disabled):not(.rdp-day_selected),
            .date-picker-popover .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
              background-color: #f3f4f6;
              color: #0a0a0a;
            }
            .date-picker-popover .rdp-button:focus-visible:not([disabled]):not(.rdp-day_selected) {
              background-color: #f3f4f6;
              outline: 2px solid #9ca3af;
              outline-offset: 0;
            }
            .date-picker-popover .rdp-nav_button:hover {
              background-color: #f3f4f6;
            }
            .date-picker-popover .rdp-day_disabled {
              opacity: 0.3;
            }
          `}</style>
      <DatePickerPopoverContext.Provider value={{ maxDropdownHeight }}>
        <DayPicker
          mode="single"
          month={month}
          onMonthChange={setMonth}
          selected={selected}
          onSelect={handleSelect}
          captionLayout="dropdown-buttons"
          fromYear={fromYear}
          toYear={toYear}
          disabled={disabledMatcher.length > 0 ? disabledMatcher : undefined}
          showOutsideDays={false}
          components={{ Dropdown: CalendarCaptionDropdown }}
        />
      </DatePickerPopoverContext.Provider>
    </div>,
    document.body,
  ) : null;

  return (
    <>
      <div ref={containerRef} className="relative w-full">
        <button
          type="button"
          data-form-field={dataFormField}
          onClick={handleOpen}
          disabled={disabled}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-controls={popoverId}
          className={`${baseInputCls} join-us-date-picker-trigger touch-manipulation flex items-center justify-between cursor-pointer text-left w-full ${
            hasError ? "border-red-500" : "border-[#e5e7eb]"
          } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
          style={{ letterSpacing: -0.3125 }}
        >
          <span className={displayValue ? "text-[#0a0a0a]" : "text-[rgba(10,10,10,0.5)]"}>
            {displayValue || placeholder}
          </span>
          <svg
            className="pointer-events-none ml-2 shrink-0 text-[#6a7282]"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 9h18" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 2v3M16 2v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {popover}
    </>
  );
}
