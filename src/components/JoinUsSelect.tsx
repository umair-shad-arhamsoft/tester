"use client";

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import { components, type MenuListProps, type MenuProps, type OptionProps } from "react-select";

const Select = dynamic(() => import("react-select"), { ssr: false }) as any;

/** Prevent react-select's input grid from expanding the control while typing. */
function SelectInput(props: any) {
  const {
    cx,
    innerRef,
    isDisabled,
    isHidden,
    inputClassName,
    selectProps,
    ...innerProps
  } = props;

  const menuOpen = Boolean(selectProps.menuIsOpen);

  return (
    <div
      className={cx({ "input-container": true })}
      style={{
        gridArea: "1 / 1 / 2 / 3",
        width: "100%",
        minWidth: 0,
        maxWidth: "100%",
        overflow: "hidden",
        display: "block",
        position: "relative",
        zIndex: menuOpen ? 2 : 1,
      }}
    >
      <input
        {...innerProps}
        className={cx({ input: true }, inputClassName)}
        ref={innerRef}
        disabled={isDisabled}
        style={{
          color: "inherit",
          background: 0,
          opacity: menuOpen ? 1 : isHidden ? 0 : 1,
          boxSizing: "border-box",
          width: "100%",
          minWidth: 0,
          maxWidth: "100%",
          border: 0,
          margin: 0,
          outline: 0,
          padding: 0,
          font: "inherit",
          WebkitAppearance: "none",
          position: "relative",
          zIndex: menuOpen ? 2 : 1,
        }}
      />
    </div>
  );
}

export type JoinUsSelectOption = {
  value: string;
  label: string;
  key?: string;
};

export interface JoinUsSelectProps {
  value: string;
  options: JoinUsSelectOption[];
  placeholder?: string;
  loading?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  isClearable?: boolean;
  dataFormField?: string;
  onValueChange: (value: string) => void;
  onOpenAttempt?: () => void;
  emptyOptionsMessage?: string;
}

const MIN_LOAD_DISPLAY_MS = 2500;

function scrollSelectedToCenter(
  menuList: HTMLDivElement,
  selectedIndex: number,
) {
  const optionElements = menuList.querySelectorAll<HTMLElement>('[role="option"]');
  const selected =
  (selectedIndex >= 0 ? optionElements[selectedIndex] : null)
  ?? menuList.querySelector<HTMLElement>('[aria-selected="true"]')
  ?? menuList.querySelector<HTMLElement>(".join-us-select__option--is-selected");

  if (!selected) return;

  const listRect = menuList.getBoundingClientRect();
  const selectedRect = selected.getBoundingClientRect();
  const relativeTop = selectedRect.top - listRect.top + menuList.scrollTop;
  const targetTop = Math.max(
    0,
    relativeTop - menuList.clientHeight / 2 + selected.offsetHeight / 2,
  );

  if (typeof menuList.scrollTo === "function") {
    menuList.scrollTo({ top: targetTop, behavior: "auto" });
  } else {
    menuList.scrollTop = targetTop;
  }

  try {
    selected.scrollIntoView({ block: "center", inline: "nearest" });
  } catch {
    menuList.scrollTop = targetTop;
  }
}

function ScrollToSelectedMenuList(props: MenuListProps<JoinUsSelectOption>) {
  const menuListRef = useRef<HTMLDivElement | null>(null);
  const { innerRef, selectProps } = props;

  const selectedIndex = useMemo(() => {
    const currentValue = selectProps.value as JoinUsSelectOption | null;
    if (!currentValue) return -1;
    return selectProps.options.findIndex((option) => {
      if (!("value" in option)) return false;
      return option.value === currentValue.value;
    });
  }, [selectProps.options, selectProps.value]);

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      menuListRef.current = node;
      if (typeof innerRef === "function") {
        innerRef(node);
      } else if (innerRef) {
        (innerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    },
    [innerRef],
  );

  useEffect(() => {
    const el = menuListRef.current;
    if (!el) return;

    const run = () => scrollSelectedToCenter(el, selectedIndex);
    const timers: number[] = [];

    run();
    timers.push(window.setTimeout(run, 0));
    timers.push(window.setTimeout(run, 50));
    timers.push(window.setTimeout(run, 100));
    timers.push(window.setTimeout(run, 200));
    timers.push(window.setTimeout(run, 300));
    timers.push(window.setTimeout(run, 350));

    const frame1 = requestAnimationFrame(() => {
      run();
      requestAnimationFrame(run);
    });

    return () => {
      cancelAnimationFrame(frame1);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [selectedIndex]);

  return <components.MenuList {...props} innerRef={setRef} />;
}

/** Prevent hover from moving keyboard focus (and auto-scrolling the list). */
function StableFocusOption(props: OptionProps<JoinUsSelectOption>) {
  const { onMouseMove: _onMouseMove, onClick, onTouchEnd, ...restInnerProps } = props.innerProps;
  const mountTime = useRef(Date.now());

  const handleInteraction = (e: any, originalHandler?: (e: any) => void) => {
    if (Date.now() - mountTime.current < 400) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    originalHandler?.(e);
  };

  return (
    <components.Option 
      {...props} 
      innerProps={{ 
        ...restInnerProps,
        onClick: onClick ? (e: any) => handleInteraction(e, onClick) : undefined,
        onTouchEnd: onTouchEnd ? (e: any) => handleInteraction(e, onTouchEnd) : undefined,
      }} 
    />
  );
}

function JoinUsClearIndicator(props: any) {
  const { innerProps, clearValue, selectProps } = props;

  return (
    <components.ClearIndicator
      {...props}
      innerProps={{
        ...innerProps,
        onMouseDown: (event: MouseEvent<HTMLDivElement>) => {
          event.preventDefault();
          event.stopPropagation();
          if (selectProps.menuIsOpen) {
            selectProps.onClearAll?.();
            return;
          }
          clearValue();
        },
        onTouchEnd: (event: TouchEvent<HTMLDivElement>) => {
          event.preventDefault();
          event.stopPropagation();
          if (selectProps.menuIsOpen) {
            selectProps.onClearAll?.();
            return;
          }
          clearValue();
        },
      }}
    />
  );
}

function JoinUsDropdownIndicator(props: any) {
  if (props.selectProps.isLoading) return null;

  return (
    <components.DropdownIndicator {...props}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="text-[#6a7282]"
      >
        <path
          d="M4 6l4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </components.DropdownIndicator>
  );
}

const SELECT_COMPONENTS = {
  IndicatorSeparator: null,
  DropdownIndicator: JoinUsDropdownIndicator,
  ClearIndicator: JoinUsClearIndicator,
  Input: SelectInput,
  MenuList: ScrollToSelectedMenuList,
  Option: StableFocusOption,
};

function JoinUsSelectComponent({
  value,
  options,
  placeholder = "Select...",
  loading = false,
  disabled = false,
  hasError = false,
  isClearable = true,
  dataFormField,
  onValueChange,
  onOpenAttempt,
  emptyOptionsMessage,
}: JoinUsSelectProps) {
  const selectRef = useRef<any>(null);
  const minTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const selectedOptionRef = useRef<JoinUsSelectOption | null>(null);
  const initialInputRef = useRef("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pendingOpen, setPendingOpen] = useState(false);
  const [minElapsed, setMinElapsed] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);

  const showLoader = loading || pendingOpen;

  const optionsByValue = useMemo(
    () => new Map(options.map((option) => [option.value, option])),
    [options],
  );

  const selectedOption = useMemo(
    () => optionsByValue.get(value) ?? null,
    [optionsByValue, value],
  );

  selectedOptionRef.current = selectedOption;

  const focusSearchInputAtEnd = useCallback((cursorPosition?: number) => {
    const placeCaret = () => {
      const input = (dataFormField
        ? document.getElementById(dataFormField)
        : selectRef.current?.inputRef) as HTMLInputElement | null;
      if (input) {
        const position = cursorPosition ?? input.value.length;
        input.focus({ preventScroll: true });
        try {
          input.setSelectionRange(position, position);
        } catch {
          /* Safari may reject until the next tick */
        }
      }
    };

    placeCaret();
    requestAnimationFrame(() => {
      requestAnimationFrame(placeCaret);
    });
  }, [dataFormField]);

  const beginSearch = useCallback(
    (shouldOpen: boolean) => {
      const label = selectedOptionRef.current?.label ?? "";
      initialInputRef.current = label;
      setInputValue(label);
      setIsFiltering(label === "");
      if (!shouldOpen) return;
      setMenuOpen(true);
      focusSearchInputAtEnd(label.length);
    },
    [focusSearchInputAtEnd],
  );

  const handleMenuOpen = useCallback(() => {
    if (disabled) return;
    if (pendingOpen) return;

    if (!loading && options.length > 0) {
      beginSearch(true);
      return;
    }

    setPendingOpen(true);
    setMinElapsed(false);
    setMenuOpen(false);
    onOpenAttempt?.();

    minTimerRef.current = setTimeout(() => {
      setMinElapsed(true);
    }, MIN_LOAD_DISPLAY_MS);
  }, [
    disabled,
    pendingOpen,
    loading,
    options.length,
    onOpenAttempt,
    beginSearch,
  ]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setPendingOpen(false);
    setMinElapsed(true);
    setInputValue("");
    setIsFiltering(false);
    initialInputRef.current = "";
    if (minTimerRef.current) {
      clearTimeout(minTimerRef.current);
      minTimerRef.current = undefined;
    }
  }, []);

  const handleMenuClose = useCallback(() => {
    closeMenu();
  }, [closeMenu]);

  useEffect(() => {
    if (!pendingOpen) return;
    if (!minElapsed || loading) return;

    setPendingOpen(false);
    beginSearch(true);
  }, [pendingOpen, minElapsed, loading, beginSearch]);

  useEffect(() => {
    return () => {
      if (minTimerRef.current) clearTimeout(minTimerRef.current);
    };
  }, []);

  const handleInputChange = useCallback((nextValue: string, meta: { action: string }) => {
    if (meta.action === "input-blur" || meta.action === "menu-close") {
      setInputValue("");
      setIsFiltering(false);
      return;
    }
    if (meta.action === "set-value") {
      return;
    }

    setInputValue(nextValue);

    if (!isFiltering && nextValue !== initialInputRef.current) {
      setIsFiltering(true);
    }
  }, [isFiltering]);

  const filterOption = useCallback(
    (option: JoinUsSelectOption, rawInput: string) => {
      if (!isFiltering) return true;
      const query = rawInput.trim().toLowerCase();
      if (!query) return true;
      return option.label.toLowerCase().includes(query);
    },
    [isFiltering],
  );

  const handleChange = useCallback(
    (opt: JoinUsSelectOption | null) => {
      onValueChange(opt?.value ?? "");
      if (!opt) {
        setInputValue("");
        setIsFiltering(true);
      }
      closeMenu();
    },
    [onValueChange, closeMenu],
  );

  const noOptionsMessage = useCallback(
    () => emptyOptionsMessage ?? "No options",
    [emptyOptionsMessage],
  );

  const handleClearAll = useCallback(() => {
    onValueChange("");
    setInputValue("");
    setIsFiltering(true);
    initialInputRef.current = "";
    focusSearchInputAtEnd(0);
  }, [onValueChange, focusSearchInputAtEnd]);

  const customStyles = useMemo(
    () => ({
      container: (base: any) => ({
        ...base,
        width: "100%",
      }),

      control: (base: any) => ({
        ...base,
        width: "100%",
        minWidth: 0,
        flexWrap: "nowrap",
        height: 52,
        minHeight: 52,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: hasError ? "#ef4444" : "#e5e7eb",
        boxShadow: "none",
        outline: "none",
        paddingLeft: 16,
        paddingRight:
          selectedOption && isClearable && !showLoader ? 50 : 36,
        fontSize: 16,
        fontFamily: "Inter, sans-serif",
        backgroundColor: disabled ? "#f3f4f6" : "#fff",
        cursor: disabled ? "not-allowed" : "pointer",
        "&:hover": {
          borderColor: "#9ca3af",
        },
      }),

      valueContainer: (base: any, state: any) => ({
        ...base,
        padding: 0,
        flexWrap: "nowrap",
        minWidth: 0,
        overflow: "hidden",
        gridTemplateColumns: "minmax(0, 1fr)",
        ...(state.selectProps.menuIsOpen
          ? {
              display: "grid",
              alignItems: "center",
            }
          : {}),
      }),

      input: (base: any, state: any) => ({
        ...base,
        margin: 0,
        padding: 0,
        minWidth: 0,
        maxWidth: "100%",
        width: "100%",
        opacity: state.selectProps.menuIsOpen ? 1 : base.opacity,
        caretColor: "#0a0a0a",
        color: "#0a0a0a",
      }),

      placeholder: (base: any, state: any) => ({
        ...base,
        color: "rgba(10,10,10,0.5)",
        display: state.selectProps.menuIsOpen ? "none" : base.display,
      }),

      singleValue: (base: any, state: any) => ({
        ...base,
        color: "#0a0a0a",
        maxWidth: "100%",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        display: state.selectProps.menuIsOpen ? "none" : "block",
        visibility: state.selectProps.menuIsOpen ? "hidden" : "visible",
        position: state.selectProps.menuIsOpen ? "absolute" : "relative",
        pointerEvents: "none",
        width: state.selectProps.menuIsOpen ? 0 : base.width,
        margin: state.selectProps.menuIsOpen ? 0 : base.margin,
        padding: state.selectProps.menuIsOpen ? 0 : base.padding,
      }),

      clearIndicator: (base: any) => ({
        ...base,
        color: "#6a7282",
        padding: 0,
        margin: 0,
        width: 20,
        height: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        ":hover": {
          color: "#0a0a0a",
        },
      }),

      dropdownIndicator: (base: any) => ({
        ...base,
        color: "#6a7282",
        padding: 0,
        margin: 0,
        width: 20,
        height: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }),

      indicatorsContainer: (base: any) => ({
        ...base,
        position: "absolute",
        right: 10,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        alignItems: "center",
        gap: 2,
        padding: 0,
        margin: 0,
      }),

      menu: (base: any) => ({
        ...base,
        borderRadius: 14,
        overflow: "hidden",
        marginTop: 6,
        marginBottom: 6,
        zIndex: 9999,
        boxShadow: "0px 4px 24px rgba(0,0,0,0.12)",
      }),

      menuList: (base: any) => ({
        ...base,
        maxHeight: 300,
        overflowX: "hidden",
        overflowY: "auto",
        overscrollBehavior: "contain",
        WebkitOverflowScrolling: "touch",
        paddingTop: 4,
        paddingBottom: 4,
      }),

      menuPortal: (base: any) => ({
        ...base,
        zIndex: 9999,
      }),

      option: (base: any, state: any) => {
        let backgroundColor = "white";
        if (state.isSelected) {
          backgroundColor = "#fef2f2";
        } else if (state.isFocused) {
          backgroundColor = "#f3f4f6";
        }
        return {
          ...base,
          backgroundColor,
          color: "#0a0a0a",
          cursor: "pointer",
          outline: "none",
          userSelect: "none",
          fontWeight: state.isSelected ? 500 : undefined,
          borderRadius: 8,
          marginLeft: 4,
          marginRight: 4,
          paddingLeft: 12,
          paddingRight: 12,
          ":hover": {
            backgroundColor: state.isSelected ? "#fef2f2" : "#f3f4f6",
          },
          ":active": {
            backgroundColor: state.isSelected ? "#fef2f2" : "#f3f4f6",
          },
        };
      },

      loadingIndicator: () => ({ display: "none" }),
    }),
    [hasError, disabled, isClearable, selectedOption, showLoader],
  );

  return (
    <div className="relative w-full min-w-0">
      <Select
        ref={selectRef}
        inputId={dataFormField}
        value={selectedOption}
        options={options}
        inputValue={inputValue}
        onInputChange={handleInputChange}
        blurInputOnSelect={false}
        isClearable={isClearable && !disabled && !showLoader && !!selectedOption}
        isLoading={showLoader}
        isDisabled={disabled}
        placeholder={placeholder}
        isSearchable={!showLoader}
        menuIsOpen={menuOpen}
        menuPlacement="bottom"
        menuShouldScrollIntoView={false}
        closeMenuOnScroll={false}
        onMenuOpen={handleMenuOpen}
        onMenuClose={handleMenuClose}
        onChange={handleChange}
        filterOption={filterOption}
        isFilteringActive={isFiltering}
        onClearAll={handleClearAll}
        noOptionsMessage={noOptionsMessage}
        menuPosition="absolute"
        styles={customStyles}
        classNamePrefix="join-us-select"
        components={SELECT_COMPONENTS}
      />

      {showLoader ? (
        <span className="pointer-events-none absolute right-[10px] top-1/2 z-[1] -translate-y-1/2">
          <Loader2 size={18} className="animate-spin text-[#6a7282]" />
        </span>
      ) : null}
    </div>
  );
}

export const JoinUsSelect = memo(JoinUsSelectComponent);