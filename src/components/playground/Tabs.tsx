"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export interface TabDefinition {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabDefinition[];
  ariaLabel?: string;
  selectedId?: string;
  defaultSelectedId?: string;
  onSelectedChange?: (selectedId: string) => void;
}

export function Tabs({
  tabs,
  ariaLabel = "Tabs",
  selectedId,
  defaultSelectedId,
  onSelectedChange,
}: TabsProps) {
  const generatedId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [internalSelectedId, setInternalSelectedId] = useState(
    defaultSelectedId ?? tabs[0]?.id ?? "",
  );
  const activeId = selectedId ?? internalSelectedId;
  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === activeId),
  );

  if (tabs.length === 0) {
    return null;
  }

  const selectTab = (id: string) => {
    if (selectedId === undefined) {
      setInternalSelectedId(id);
    }
    onSelectedChange?.(id);
  };

  const focusTab = (index: number) => {
    const nextIndex = (index + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];
    selectTab(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(tabs.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div>
      <div
        aria-label={ariaLabel}
        role="tablist"
        className="flex flex-wrap gap-1 border-b border-[var(--line)]"
      >
        {tabs.map((tab, index) => {
          const tabId = `${generatedId}-tab-${tab.id}`;
          const panelId = `${generatedId}-panel-${tab.id}`;
          const isSelected = tab.id === tabs[activeIndex].id;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              id={tabId}
              role="tab"
              aria-controls={panelId}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`border-b-2 px-4 py-3 text-sm font-bold transition focus:outline-2 focus:outline-offset-2 focus:outline-[#3b7b5d] ${
                isSelected
                  ? "border-[var(--foreground)] text-[var(--foreground)]"
                  : "border-transparent text-[var(--ink-muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => {
        const tabId = `${generatedId}-tab-${tab.id}`;
        const panelId = `${generatedId}-panel-${tab.id}`;
        const isSelected = tab.id === tabs[activeIndex].id;

        return (
          <div
            key={panelId}
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            tabIndex={isSelected ? 0 : -1}
            hidden={!isSelected}
            className="pt-5 outline-none focus:outline-2 focus:outline-offset-4 focus:outline-[#3b7b5d]"
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}
