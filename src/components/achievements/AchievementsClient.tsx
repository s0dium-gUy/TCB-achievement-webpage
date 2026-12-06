"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import {
  CATEGORIES,
  MEMBERS,
  getAvailableYears,
  getMemberWins,
  getTopCategory,
  type Achievement,
  type Category,
  type Member,
} from "@/lib/achievements/data";
import { getInitials } from "./categoryMeta";
import { DetailPanel } from "./DetailPanel";
import { Filters, type ThemeMode } from "./Filters";
import { Roster } from "./Roster";
import styles from "./AchievementsClient.module.css";

const Stage3D = dynamic(() => import("./Stage3D"), { ssr: false });

const STAGE_VISIBLE_SPAN = 1;
const STAGE_ANGLE_STEP = 78;
const STAGE_RADIUS_PX = 280;
const STAGE_CARD_GAP_PX = 28;

function wrappedOffset(index: number, selected: number, count: number): number {
  if (count <= 0) return 0;
  let offset = index - selected;
  if (offset > count / 2) offset -= count;
  if (offset < -count / 2) offset += count;
  return offset;
}

function matchesAchievement(
  ach: Achievement,
  member: Member,
  cat: Category | "All",
  year: number | "All",
  query: string,
): boolean {
  if (cat !== "All" && ach.category !== cat) return false;
  if (year !== "All" && ach.year !== year) return false;
  if (query.length > 0) {
    const q = query.toLowerCase();
    const haystack = [
      member.name,
      member.role,
      member.domain ?? "",
      ach.title,
      ach.org,
      ach.category,
      ach.rank ?? "",
      ach.ctc ?? "",
      String(ach.year),
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

export function AchievementsClient() {
  const years = useMemo(() => getAvailableYears(MEMBERS), []);
  const totalAchievements = useMemo(
    () => MEMBERS.reduce((acc, m) => acc + m.achievements.length, 0),
    [],
  );

  const [activeCategory, setActiveCategory] = useState<Category | "All">(() => {
    if (typeof window === "undefined") return "All";
    const qCat = new URLSearchParams(window.location.search).get("cat");
    return qCat && (CATEGORIES as readonly string[]).includes(qCat)
      ? (qCat as Category)
      : "All";
  });
  const [activeYear, setActiveYear] = useState<number | "All">(() => {
    if (typeof window === "undefined") return "All";
    const qYear = new URLSearchParams(window.location.search).get("year");
    if (qYear && /^\d{4}$/.test(qYear)) {
      const parsed = Number(qYear);
      if (years.includes(parsed)) return parsed;
    }
    return "All";
  });
  const [search, setSearch] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>(() => {
    if (typeof window === "undefined") return MEMBERS[0].slug;
    const qMember = new URLSearchParams(window.location.search).get("member");
    return qMember && MEMBERS.some((m) => m.slug === qMember)
      ? qMember
      : MEMBERS[0].slug;
  });
  const [theme, setTheme] = useState<ThemeMode>("teal");
  const [brokenSplash, setBrokenSplash] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState(false);
  const [stageRadius, setStageRadius] = useState(STAGE_RADIUS_PX);
  const cylinderSceneRef = useRef<HTMLDivElement | null>(null);

  const detailRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionMq.matches);
    syncMotion();
    motionMq.addEventListener("change", syncMotion);
    return () => motionMq.removeEventListener("change", syncMotion);
  }, []);

  // Compute category counts (respecting activeYear & search)
  const categoryCounts = useMemo(() => {
    const counts: Record<Category | "All", number> = {
      All: 0,
      Hackathon: 0,
      Competition: 0,
      Placement: 0,
      "Event podium": 0,
      Other: 0,
    };

    const trimmed = search.trim();
    for (const m of MEMBERS) {
      for (const a of m.achievements) {
        if (matchesAchievement(a, m, "All", activeYear, trimmed)) {
          counts.All += 1;
          counts[a.category] += 1;
        }
      }
    }
    return counts;
  }, [activeYear, search]);

  // Filter members and their visible achievements
  const filteredEntries = useMemo(() => {
    const trimmed = search.trim();
    const list: { member: Member; achievements: Achievement[] }[] = [];
    for (const m of MEMBERS) {
      const matched = m.achievements.filter((a) =>
        matchesAchievement(a, m, activeCategory, activeYear, trimmed),
      );
      if (matched.length > 0) {
        list.push({ member: m, achievements: matched });
      }
    }
    return list;
  }, [activeCategory, activeYear, search]);

  const filteredMembers = useMemo(
    () => filteredEntries.map((e) => e.member),
    [filteredEntries],
  );

  // Ensure selected member is always valid in the filtered list
  const activeEntry = useMemo(() => {
    const found = filteredEntries.find((e) => e.member.slug === selectedSlug);
    return found ?? filteredEntries[0] ?? null;
  }, [filteredEntries, selectedSlug]);

  const effectiveSlug = activeEntry?.member.slug ?? selectedSlug;

  // Size the invisible cylinder from the live card width so faces stay separated.
  useEffect(() => {
    const scene = cylinderSceneRef.current;
    if (!scene) return;

    const updateRadius = () => {
      const frame = scene.querySelector<HTMLElement>(
        `[data-splash-active="true"] [data-splash-frame="true"]`,
      );
      const cardWidth =
        frame?.offsetWidth || (scene.clientWidth <= 360 ? 185 : 260);
      const halfStepRad = ((STAGE_ANGLE_STEP - 14) * Math.PI) / 360;
      const fitted =
        cardWidth / (2 * Math.tan(halfStepRad)) + STAGE_CARD_GAP_PX;
      setStageRadius(Math.max(220, Math.round(fitted)));
    };

    updateRadius();
    const ro = new ResizeObserver(updateRadius);
    ro.observe(scene);
    return () => ro.disconnect();
  }, [effectiveSlug, filteredMembers.length]);

  // Sync URL query params
  useEffect(() => {
    const params = new URLSearchParams();
    if (effectiveSlug) params.set("member", effectiveSlug);
    if (activeCategory !== "All") params.set("cat", activeCategory);
    if (activeYear !== "All") params.set("year", String(activeYear));
    const qs = params.toString();
    const nextUrl = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [effectiveSlug, activeCategory, activeYear]);

  // Sync [data-theme] on <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "teal" ? "ink" : "teal"));
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveCategory("All");
    setActiveYear("All");
    setSearch("");
  }, []);

  const stepMember = useCallback(
    (delta: number) => {
      if (filteredMembers.length <= 1) return;
      const idx = filteredMembers.findIndex((m) => m.slug === effectiveSlug);
      const current = idx === -1 ? 0 : idx;
      const next =
        (current + delta + filteredMembers.length) % filteredMembers.length;
      setSelectedSlug(filteredMembers[next].slug);
    },
    [filteredMembers, effectiveSlug],
  );

  const handlePrev = useCallback(() => stepMember(-1), [stepMember]);
  const handleNext = useCallback(() => stepMember(1), [stepMember]);

  // Keyboard navigation: ArrowLeft/Right/Up/Down, A/D, Enter, Esc
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        if (e.key === "Escape") {
          target?.blur();
          handleResetFilters();
        }
        return;
      }

      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowUp" ||
        e.key === "a" ||
        e.key === "A"
      ) {
        e.preventDefault();
        handlePrev();
      } else if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === "d" ||
        e.key === "D"
      ) {
        e.preventDefault();
        handleNext();
      } else if (e.key === "Enter") {
        detailRef.current?.focus();
      } else if (e.key === "Escape") {
        handleResetFilters();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext, handleResetFilters]);

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx > 0) handlePrev();
      else handleNext();
    }
  };

  const selectedMember = activeEntry?.member ?? MEMBERS[0];
  const visibleAchievements =
    activeEntry?.achievements ?? selectedMember.achievements;
  const topCategory = getTopCategory(selectedMember, activeCategory);
  const selectedIndex = Math.max(
    0,
    filteredMembers.findIndex((m) => m.slug === effectiveSlug),
  );

  return (
    <div className={styles.page}>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          <span>
            <span className={styles.marqueeHighlight}>THE CODEBREAKERS CLUB</span>
            <span className={styles.marqueeSep}>•</span>
            RBU NAGPUR
            <span className={styles.marqueeSep}>•</span>
            <span className={styles.marqueeHighlight}>{MEMBERS.length}</span> CONTRIBUTORS
            <span className={styles.marqueeSep}>•</span>
            <span className={styles.marqueeHighlight}>{totalAchievements}</span> ACHIEVEMENTS
            <span className={styles.marqueeSep}>•</span>
            HACKATHONS
            <span className={styles.marqueeSep}>•</span>
            PLACEMENTS
            <span className={styles.marqueeSep}>•</span>
            OLYMPIADS
            <span className={styles.marqueeSep}>•</span>
          </span>
          <span>
            <span className={styles.marqueeHighlight}>THE CODEBREAKERS CLUB</span>
            <span className={styles.marqueeSep}>•</span>
            RBU NAGPUR
            <span className={styles.marqueeSep}>•</span>
            <span className={styles.marqueeHighlight}>{MEMBERS.length}</span> CONTRIBUTORS
            <span className={styles.marqueeSep}>•</span>
            <span className={styles.marqueeHighlight}>{totalAchievements}</span> ACHIEVEMENTS
            <span className={styles.marqueeSep}>•</span>
            HACKATHONS
            <span className={styles.marqueeSep}>•</span>
            PLACEMENTS
            <span className={styles.marqueeSep}>•</span>
            OLYMPIADS
            <span className={styles.marqueeSep}>•</span>
          </span>
        </div>
      </div>

      <main className={styles.container}>
        <header className={styles.topHeader}>
          <div className={styles.titleRow}>
            <div className={styles.titleBlock}>
              <span className={styles.eyebrow}>
                The CodeBreakers Club · Ramdeobaba University, Nagpur
              </span>
              <h1 className={styles.heading}>Achievements Roster</h1>
            </div>

            <div className={styles.sticker}>
              <span className={styles.stickerStar} aria-hidden="true">★</span>
              <span>
                <strong className={styles.stickerNum}>{MEMBERS.length}</strong> Achievers ·{" "}
                <strong className={styles.stickerNum}>{totalAchievements}</strong> Wins
              </span>
            </div>
          </div>

          <Filters
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            categoryCounts={categoryCounts}
            years={years}
            activeYear={activeYear}
            onYearChange={setActiveYear}
            search={search}
            onSearchChange={setSearch}
            theme={theme}
            onToggleTheme={handleToggleTheme}
          />
        </header>

        <div className={styles.workspace}>
          <div className={styles.rosterWrap}>
            <Roster
              members={filteredMembers}
              totalCount={MEMBERS.length}
              selectedSlug={effectiveSlug}
              onSelect={setSelectedSlug}
              onPrev={handlePrev}
              onNext={handleNext}
              onResetFilters={handleResetFilters}
            />
          </div>

          <section
            className={styles.stage}
            aria-label="Selected member showcase"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className={styles.watermark} aria-hidden="true">
              <span className={styles.watermarkText}>
                {selectedMember.name}
              </span>
            </div>

            <Stage3D category={topCategory} />

            {activeEntry ? (
              <>
                <button
                  type="button"
                  className={`${styles.stageArrow} ${styles.stagePrev}`}
                  onClick={handlePrev}
                  disabled={filteredMembers.length <= 1}
                  aria-label="Previous achiever"
                >
                  ←
                </button>

                <div
                  ref={cylinderSceneRef}
                  className={styles.cylinderScene}
                  aria-live="polite"
                >
                  <div className={styles.cylinderStage}>
                    {filteredMembers.map((member, index) => {
                      const offset = wrappedOffset(
                        index,
                        selectedIndex,
                        filteredMembers.length,
                      );
                      if (Math.abs(offset) > STAGE_VISIBLE_SPAN) return null;

                      const isSelected = member.slug === effectiveSlug;
                      const showPhoto =
                        Boolean(member.photo) && !brokenSplash[member.slug];
                      const memberTop = getTopCategory(member, activeCategory);
                      const angle = offset * STAGE_ANGLE_STEP;
                      const opacity = isSelected ? 1 : 0.72;

                      return (
                        <div
                          key={member.slug}
                          className={`${styles.splashCard} ${
                            isSelected ? styles.splashCardActive : ""
                          }`}
                          data-splash-active={isSelected ? "true" : undefined}
                          style={{
                            transform: `translate3d(-50%, -50%, 0) rotateY(${angle}deg) translateZ(${stageRadius}px)`,
                            opacity,
                            transition: reducedMotion
                              ? "opacity 0.15s ease"
                              : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease",
                          }}
                          aria-hidden={!isSelected}
                        >
                          <div
                            className={styles.splashFrame}
                            data-splash-frame="true"
                          >
                            {showPhoto && member.photo ? (
                              <Image
                                src={member.photo}
                                alt={
                                  isSelected
                                    ? `${member.name} — ${member.role}`
                                    : ""
                                }
                                fill
                                sizes="(max-width: 767px) 185px, 290px"
                                className={styles.splashImg}
                                priority={isSelected}
                                onError={() =>
                                  setBrokenSplash((prev) => ({
                                    ...prev,
                                    [member.slug]: true,
                                  }))
                                }
                              />
                            ) : (
                              <div
                                className={styles.splashInitials}
                                aria-hidden="true"
                              >
                                {getInitials(member.name)}
                              </div>
                            )}
                          </div>

                          {isSelected && (
                            <div className={styles.stageBadge}>
                              <span>{memberTop}</span>
                              <span className={styles.stageBadgeSep}>·</span>
                              <span className={styles.stageBadgeWins}>
                                {getMemberWins(member)}{" "}
                                {getMemberWins(member) === 1 ? "Win" : "Wins"}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  className={`${styles.stageArrow} ${styles.stageNext}`}
                  onClick={handleNext}
                  disabled={filteredMembers.length <= 1}
                  aria-label="Next achiever"
                >
                  →
                </button>
              </>
            ) : (
              <div className={styles.emptyStage}>
                No achiever selected. Try clearing your filters.
              </div>
            )}

            <div className={styles.kbdHint} aria-hidden="true">
              ←/→ or A/D to switch · Esc reset
            </div>
          </section>

          <div className={styles.detailWrap}>
            {activeEntry && (
              <DetailPanel
                member={selectedMember}
                filteredAchievements={visibleAchievements}
                panelRef={detailRef}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
