"use client";

import Image from "next/image";
import { useState } from "react";
import { getMemberWins, type Member } from "@/lib/achievements/data";
import { getInitials } from "./categoryMeta";
import styles from "./Roster.module.css";

type RosterProps = {
  members: readonly Member[];
  totalCount: number;
  selectedSlug: string;
  onSelect: (slug: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onResetFilters: () => void;
};

export function Roster({
  members,
  totalCount,
  selectedSlug,
  onSelect,
  onPrev,
  onNext,
  onResetFilters,
}: RosterProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  return (
    <aside className={styles.panel} aria-label="Member roster">
      <div className={styles.header}>
        <span className={styles.heading}>
          Roster ({members.length}/{totalCount})
        </span>
        <div className={styles.navBtns}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={onPrev}
            disabled={members.length <= 1}
            aria-label="Previous member"
          >
            ← Prev
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={onNext}
            disabled={members.length <= 1}
            aria-label="Next member"
          >
            Next →
          </button>
        </div>
      </div>

      {members.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyText}>No contributors match these filters.</p>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={onResetFilters}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={styles.list}
          role="listbox"
          aria-label="Select a TCB achiever"
        >
          {members.map((member) => {
            const isSelected = member.slug === selectedSlug;
            const wins = getMemberWins(member);
            const stars = Math.min(wins, 5);
            const showPhoto = Boolean(member.photo) && !brokenImages[member.slug];

            return (
              <button
                key={member.slug}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`${styles.tile} ${
                  isSelected ? styles.tileSelected : ""
                }`}
                onClick={() => onSelect(member.slug)}
                data-member-slug={member.slug}
              >
                {isSelected && <span className={styles.pointer} aria-hidden="true" />}

                <div className={styles.avatarBox}>
                  {showPhoto && member.photo ? (
                    <Image
                      src={member.photo}
                      alt={`${member.name} portrait`}
                      fill
                      sizes="(max-width: 767px) 88px, 110px"
                      className={styles.avatarImg}
                      priority={isSelected}
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [member.slug]: true,
                        }))
                      }
                    />
                  ) : (
                    <div className={styles.initials} aria-hidden="true">
                      {getInitials(member.name)}
                    </div>
                  )}

                  <span
                    className={styles.stars}
                    aria-label={`${stars} star rarity (${wins} wins)`}
                  >
                    {"★".repeat(stars)}
                  </span>
                </div>

                <div className={styles.tileFooter}>
                  <span className={styles.tileName}>{member.name}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </aside>
  );
}
