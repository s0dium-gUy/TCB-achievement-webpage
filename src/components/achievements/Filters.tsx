"use client";

import type { CSSProperties } from "react";
import { CATEGORIES, type Category } from "@/lib/achievements/data";
import { CategoryIcon } from "./CategoryIcon";
import { CATEGORY_META } from "./categoryMeta";
import styles from "./Filters.module.css";

export type ThemeMode = "teal" | "ink";

type FiltersProps = {
  activeCategory: Category | "All";
  onCategoryChange: (cat: Category | "All") => void;
  categoryCounts: Record<Category | "All", number>;
  years: number[];
  activeYear: number | "All";
  onYearChange: (year: number | "All") => void;
  search: string;
  onSearchChange: (value: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
};

export function Filters({
  activeCategory,
  onCategoryChange,
  categoryCounts,
  years,
  activeYear,
  onYearChange,
  search,
  onSearchChange,
  theme,
  onToggleTheme,
}: FiltersProps) {
  return (
    <div className={styles.bar}>
      <div
        className={styles.categories}
        role="group"
        aria-label="Filter by achievement category"
      >
        <button
          type="button"
          className={`${styles.pill} ${
            activeCategory === "All" ? styles.pillActive : ""
          }`}
          onClick={() => onCategoryChange("All")}
          aria-pressed={activeCategory === "All"}
        >
          <CategoryIcon category="All" size={15} />
          <span>All</span>
          <span className={styles.count}>{categoryCounts.All}</span>
        </button>

        {CATEGORIES.map((cat) => {
          const meta = CATEGORY_META[cat];
          const isActive = activeCategory === cat;
          const styleVars = {
            "--pill-bg": meta.bgVar,
            "--pill-fg": meta.fgVar,
          } as CSSProperties;

          return (
            <button
              key={cat}
              type="button"
              className={`${styles.pill} ${isActive ? styles.pillActive : ""}`}
              style={styleVars}
              onClick={() => onCategoryChange(cat)}
              aria-pressed={isActive}
            >
              <CategoryIcon category={cat} size={15} />
              <span>{cat}</span>
              <span className={styles.count}>{categoryCounts[cat]}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.controls}>
        <div className={styles.searchWrap}>
          <input
            type="search"
            className={styles.searchInput}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search member, org, or win..."
            aria-label="Search members or achievements"
          />
          {search.length > 0 && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <select
          className={styles.select}
          value={activeYear === "All" ? "All" : String(activeYear)}
          onChange={(e) =>
            onYearChange(
              e.target.value === "All" ? "All" : Number(e.target.value),
            )
          }
          aria-label="Filter by year"
        >
          <option value="All">All Years</option>
          {years.map((yr) => (
            <option key={yr} value={String(yr)}>
              {yr}
            </option>
          ))}
        </select>

        <button
          type="button"
          className={styles.themeBtn}
          onClick={onToggleTheme}
          aria-label={`Switch theme (current: ${
            theme === "teal" ? "Teal" : "Ink + Gold"
          })`}
        >
          <span className={styles.swatch} aria-hidden="true" />
          <span>{theme === "teal" ? "Theme: Teal" : "Theme: Ink + Gold"}</span>
        </button>
      </div>
    </div>
  );
}
