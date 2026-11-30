"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { RiArrowDownSLine } from "@remixicon/react";
import {
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Popover as AriaPopover,
  Pressable,
} from "react-aria-components";
import { RadioDot } from "@/components/base/radio/radio";
import { SearchField } from "@/components/base/search-field/search-field";
import { cx } from "@/utils/cx";
import {
  EFFORT_LEVELS,
  EffortSlider,
  MENU_POPOVER_CLASS,
  useMenuState,
} from "./model-menu";

export type ModelPickerModel = {
  id: string;
  name: string;
  note?: string;
  isMock?: boolean;
  icon?: ReactNode;
};

export type ModelPickerProvider = {
  id: string;
  name: string;
  logo?: string;
  isMock?: boolean;
  models: ModelPickerModel[];
};

export type ModelPickerProps = {
  providers: ModelPickerProvider[];
  value: string;
  onChange: (modelId: string) => void;
  effort: number;
  onEffortChange: (effort: number) => void;
  placement?: "top start" | "top end";
  footer?: ReactNode;
};

type ModelPickerLineupProps = {
  provider: ModelPickerProvider;
  value: string;
  onChange: (modelId: string) => void;
  effort: number;
  onEffortChange: (effort: number) => void;
  onClose: () => void;
};

type ModelPickerSearchResultsProps = {
  providers: ModelPickerProvider[];
  query: string;
  onNavigate: (providerId: string) => void;
};

export function ModelPicker({ providers, value, onChange, effort, onEffortChange, placement, footer }: ModelPickerProps) {
  const { open, setOpen, triggerRef, popoverRef, onOpenChange } = useMenuState();
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const [activeProviderId, setActiveProviderId] = useState(() =>
    providers.find((p) => p.models.some((m) => m.id === value))?.id ?? providers[0]?.id
  );
  useEffect(() => {
    const provider = providers.find((p) => p.models.some((m) => m.id === value));
    if (provider) setActiveProviderId(provider.id);
  }, [value]);
  useEffect(() => {
    if (!open) { setSearching(false); setQuery(""); }
  }, [open]);
  useEffect(() => {
    if (!open || searching) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.key === "/") { e.preventDefault(); setSearching(true); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, searching]);
  const currentModel = providers.flatMap((p) => p.models).find((m) => m.id === value);
    return (
    <AriaDialogTrigger isOpen={open} onOpenChange={onOpenChange}>
      <Pressable ref={triggerRef}>
        <button type="button" className="flex h-8 shrink-0 cursor-pointer items-center justify-center gap-0.5 rounded-xl bg-background-primary-default py-1.5 pe-1 ps-2 outline-none transition-colors duration-150 ease hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring">
          <span className="px-0.5 text-body-medium whitespace-nowrap text-text-secondary">
            {currentModel ? currentModel.name : value}
          </span>
          <RiArrowDownSLine
            className={cx("size-[18px] shrink-0 text-foreground-icon-secondary transition-transform duration-200 ease", open && "rotate-180")}
            aria-hidden
          />
        </button>
      </Pressable>
      <AriaPopover ref={popoverRef} isNonModal placement={placement ?? "top start"} offset={8} className={cx(MENU_POPOVER_CLASS, "w-[341px]")}>
        <AriaDialog aria-label="Model picker" className="flex max-h-[inherit] flex-col outline-none">
          {searching ? (
  <div className="shrink-0 px-2 pt-2" onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); setSearching(false); setQuery(""); } }}>
    <SearchField value={query} onChange={setQuery} placeholder="Search models" aria-label="Quick search" size="small" shape="rounded" autoFocus />
  </div>
) : (
  <div className="flex shrink-0 items-center justify-between px-2 pt-2">
    <span className="ps-2 text-body-medium text-text-secondary">Models</span>
    <button type="button" onClick={() => setSearching(true)} className="flex cursor-pointer items-center gap-1.5 rounded-lg px-1.5 py-1 text-body-2-regular text-text-tertiary outline-none transition-colors hover:bg-background-primary-hover hover:text-text-secondary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
      Quick Search
      <kbd className="flex h-4 min-w-4 items-center justify-center rounded border border-border-button-default bg-background-secondary-default px-1 text-[10px] leading-none text-text-tertiary">/</kbd>
    </button>
  </div>
)}
          <div className="flex min-h-0 flex-1">
  <div className="flex w-12 shrink-0 flex-col items-center gap-1 overflow-y-auto px-1 py-2">
    {providers.map((provider) => {
      const isActive = provider.id === activeProviderId;
      return (
        <button
          key={provider.id}
          type="button"
          aria-label={provider.name}
          aria-pressed={isActive}
          title={provider.name}
          onClick={() => setActiveProviderId(provider.id)}
          className={cx(
            "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-border-focus-ring",
            isActive ? "bg-accent-500 text-white" : "hover:bg-background-primary-hover",
          )}
        >
          {provider.logo ? (
            <img src={provider.logo} alt="" className="size-6 rounded-md object-cover" />
          ) : (
            <span
              className={cx(
                "flex size-8 items-center justify-center rounded-lg text-body-medium",
                isActive ? "text-white" : "bg-background-tertiary-default text-text-primary",
              )}
            >
              {provider.name.charAt(0)}
            </span>
          )}
        </button>
      );
    })}
  </div>
  {searching ? (
    <ModelPickerSearchResults
      providers={providers}
      query={query}
      onNavigate={(providerId) => {
        setActiveProviderId(providerId);
        setSearching(false);
        setQuery("");
      }}
    />
  ) : (
    (() => {
      const activeProvider = providers.find((p) => p.id === activeProviderId) ?? providers[0];
      return activeProvider ? (
        <ModelPickerLineup
          provider={activeProvider}
          value={value}
          onChange={onChange}
          effort={effort}
          onEffortChange={onEffortChange}
          onClose={() => setOpen(false)}
        />
      ) : null;
    })()
  )}
</div>
          {footer && (
            <div className="shrink-0 border-t border-border-button-default px-3 py-2">
              {footer}
            </div>
          )}
        </AriaDialog>
      </AriaPopover>
    </AriaDialogTrigger>
  );
}

function ModelPickerLineup(props: ModelPickerLineupProps) {
  const { provider, value, onChange, effort, onEffortChange, onClose } = props;
  const [effortOpen, setEffortOpen] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setEffortOpen(false);
  }, [value]);

  useEffect(() => {
    if (!effortOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!popupRef.current?.contains(target) && !chipRef.current?.contains(target)) {
        setEffortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [effortOpen]);

  useEffect(() => {
    if (!effortOpen) return;
    popupRef.current?.scrollIntoView({ block: "nearest" });
  }, [effortOpen]);

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain">
      <div className="shrink-0 px-2 pb-1 pt-2">
        <span className="ps-2 text-body-medium text-text-secondary">
          {provider.name}
          {provider.isMock ? " · 模拟" : ""}
        </span>
      </div>
      <div className="flex flex-col gap-1 px-2 pb-2" role="radiogroup" aria-label="Model">
        {provider.models.map((model) => {
          const isSelected = model.id === value;

          return (
            <div
              key={model.id}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              className={cx(
                "relative flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-2lg p-2 outline-none transition-colors",
                isSelected
                  ? "bg-background-primary-hover"
                  : "hover:bg-background-primary-hover focus-visible:bg-background-primary-hover"
              )}
              onClick={() => {
                onChange(model.id);
                onClose();
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape" && effortOpen) {
                  e.stopPropagation();
                  setEffortOpen(false);
                  return;
                }

                if (e.key === "Enter" || e.key === " ") {
                  if ((e.target as HTMLElement).closest("button")) return;
                  e.preventDefault();
                  onChange(model.id);
                  onClose();
                }
              }}
            >
              <span className="flex min-w-0 flex-1 items-center gap-2">
                {model.icon ? (
                  <span className="flex size-4 shrink-0 items-center justify-center text-foreground-icon-secondary">
                    {model.icon}
                  </span>
                ) : null}
                <span className="min-w-0">
                  <span className="block truncate text-body-medium text-text-primary">{model.name}</span>
                  {model.note ? (
                    <span className="block truncate text-body-2-regular text-text-tertiary">{model.note}</span>
                  ) : null}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1">
                {isSelected && (<button ref={chipRef} type="button" data-effort-chip aria-label={`Effort: ${EFFORT_LEVELS[effort]}`} aria-expanded={effortOpen} onClick={(e) => { e.stopPropagation(); setEffortOpen((v) => !v); }} className="flex shrink-0 cursor-pointer items-center gap-0.5 rounded-full px-1.5 py-0.5 text-body-2-medium text-text-secondary outline-none transition-colors hover:bg-background-tertiary-default hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring">{EFFORT_LEVELS[effort]}<RiArrowDownSLine className="size-3.5" aria-hidden /></button>)}{isSelected && effortOpen && (<div ref={popupRef} role="dialog" aria-label="Effort" className="absolute right-0 top-full z-30 mt-1 w-[220px] rounded-2xl border border-border-button-default bg-background-primary-default p-3 shadow-dropdown" onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}><span className="ps-2 text-body-medium text-text-secondary">Effort{" "}<motion.span key={EFFORT_LEVELS[effort]} initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.35, ease: "easeOut" }} className="inline-block text-text-primary">{EFFORT_LEVELS[effort]}</motion.span></span><div className="flex w-full items-center justify-between px-2 pt-2 pb-[3px]"><span className="text-body-2-medium whitespace-nowrap text-text-secondary">Faster</span><span className="text-body-2-medium whitespace-nowrap text-text-secondary">Smarter</span></div><div className="w-full px-2 pb-2"><EffortSlider value={effort} onChange={onEffortChange} /></div></div>)}
                <RadioDot selected={isSelected} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ModelPickerSearchResults(props: ModelPickerSearchResultsProps) {
  const normalizedQuery = props.query.trim().toLowerCase();
  const hasQuery = normalizedQuery.length > 0;

  const filteredProviders = props.providers
    .map((provider) => {
      if (!hasQuery) {
        return { provider, models: provider.models };
      }

      const providerName = provider.name.toLowerCase();
      const models = provider.models.filter((model) => {
        const modelName = model.name.toLowerCase();
        return modelName.includes(normalizedQuery) || providerName.includes(normalizedQuery);
      });

      return { provider, models };
    })
    .filter(({ models }) => (hasQuery ? models.length > 0 : true));

  const hasResults = filteredProviders.some(({ models }) => models.length > 0);

  if (!hasResults) {
    return (
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain">
        <div className="px-4 py-6 text-center text-body-2-regular text-text-tertiary">No matching models</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain">
      {filteredProviders.map(({ provider, models }) => (
        <div key={provider.id}>
          <div className="shrink-0 px-2 pb-1 pt-2">
            <span className="ps-2 text-body-2-medium text-text-tertiary">{provider.name}</span>
          </div>
          <div className="flex flex-col gap-1 px-2 pb-2">
            {models.map((model) => (
              <button
                key={model.id}
                type="button"
                onClick={() => props.onNavigate(provider.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-2lg p-2 text-left outline-none transition-colors hover:bg-background-primary-hover focus-visible:bg-background-primary-hover"
              >
                <span className="min-w-0">
                  <span className="block truncate text-body-medium text-text-primary">{model.name}</span>
                  {model.note ? (
                    <span className="block truncate text-body-2-regular text-text-tertiary">{model.note}</span>
                  ) : null}
                </span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
