import {
  getMemberWins,
  getTopCategory,
  type Achievement,
  type Member,
} from "@/lib/achievements/data";
import styles from "./StatBlock.module.css";

type StatBlockProps = {
  member: Member;
  visibleAchievements: readonly Achievement[];
};

export function StatBlock({ member, visibleAchievements }: StatBlockProps) {
  const totalWins = getMemberWins(member);
  const topCat = getTopCategory(member);

  const placement = member.achievements.find((a) => Boolean(a.ctc));
  const bestRank = member.achievements.find((a) => Boolean(a.rank));
  const thirdValue = placement?.ctc ?? bestRank?.rank ?? String(visibleAchievements[0]?.year ?? 2025);
  const thirdLabel = placement?.ctc
    ? "Top CTC"
    : bestRank?.rank
      ? "Best Rank"
      : "Latest Year";

  return (
    <div className={styles.grid} aria-label="Member achievement stats">
      <div className={`${styles.box} ${styles.boxPrimary}`}>
        <span className={styles.value}>{totalWins}</span>
        <span className={styles.label}>{totalWins === 1 ? "Win" : "Wins"}</span>
      </div>

      <div className={styles.box}>
        <span className={styles.value} style={{ fontSize: "1.05rem" }}>
          {topCat}
        </span>
        <span className={styles.label}>Signature</span>
      </div>

      <div className={`${styles.box} ${styles.boxAccent}`}>
        <span className={styles.value} style={{ fontSize: "1.15rem" }}>
          {thirdValue}
        </span>
        <span className={styles.label}>{thirdLabel}</span>
      </div>
    </div>
  );
}
