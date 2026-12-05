"use client";

import type { Achievement, Member } from "@/lib/achievements/data";
import { CategoryIcon } from "./CategoryIcon";
import { CATEGORY_META } from "./categoryMeta";
import { StatBlock } from "./StatBlock";
import styles from "./DetailPanel.module.css";

type DetailPanelProps = {
  member: Member;
  filteredAchievements: readonly Achievement[];
  panelRef?: React.RefObject<HTMLElement | null>;
};

export function DetailPanel({
  member,
  filteredAchievements,
  panelRef,
}: DetailPanelProps) {
  const isFiltered = filteredAchievements.length !== member.achievements.length;

  return (
    <section
      ref={panelRef}
      className={styles.panel}
      aria-label={`${member.name} achievements`}
      tabIndex={-1}
    >
      <header className={styles.header}>
        <div className={styles.chips}>
          <span className={styles.chipRole}>{member.role}</span>
          {member.domain && (
            <span className={styles.chipDomain}>{member.domain}</span>
          )}
        </div>

        <h2 className={styles.name}>{member.name}</h2>

        {(member.github || member.linkedin) && (
          <div className={styles.socials}>
            {member.github && (
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label={`${member.name} on GitHub`}
              >
                GitHub ↗
              </a>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label={`${member.name} on LinkedIn`}
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        )}
      </header>

      <StatBlock member={member} visibleAchievements={filteredAchievements} />

      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle}>Talents &amp; Wins</h3>
        {isFiltered && (
          <span className={styles.filterNote}>
            Showing {filteredAchievements.length} of {member.achievements.length}
          </span>
        )}
      </div>

      <ul className={styles.talents}>
        {filteredAchievements.map((ach, idx) => {
          const meta = CATEGORY_META[ach.category];
          return (
            <li
              key={`${member.slug}-${ach.title}-${ach.org}-${idx}`}
              className={styles.card}
            >
              <div
                className={styles.iconBox}
                style={{ background: meta.bgVar, color: meta.fgVar }}
                aria-hidden="true"
              >
                <CategoryIcon category={ach.category} size={18} />
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.cardTitle}>{ach.title}</span>
                  {ach.ctc ? (
                    <span className={`${styles.badge} ${styles.badgeCtc}`}>
                      {ach.ctc}
                    </span>
                  ) : ach.rank ? (
                    <span className={styles.badge}>{ach.rank}</span>
                  ) : null}
                </div>

                <div className={styles.cardMeta}>
                  <span className={styles.catTag}>{ach.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ach.org}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ach.year}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
