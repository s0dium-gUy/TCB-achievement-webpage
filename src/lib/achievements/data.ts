export type Category =
  | "Hackathon"
  | "Competition"
  | "Placement"
  | "Event podium"
  | "Other";

export type Achievement = {
  title: string;
  rank?: string;
  category: Category;
  org: string;
  year: number;
  ctc?: string;
};

export type Member = {
  slug: string;
  name: string;
  role: string;
  domain?: string;
  photo?: string;
  github?: string;
  linkedin?: string;
  achievements: Achievement[];
};

export const CATEGORIES: readonly Category[] = [
  "Hackathon",
  "Competition",
  "Placement",
  "Event podium",
  "Other",
] as const;

export const MEMBERS: readonly Member[] = [
  {
    "slug": "harshit-sahu",
    "name": "Harshit Sahu",
    "role": "Tech Lead",
    "domain": "Core Team",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Harshit_Sahu.webp",
    "github": "https://github.com/HarshitSahu01",
    "linkedin": "https://www.linkedin.com/in/harshit-sahu01",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Porter",
        "year": 2025,
        "ctc": "19 LPA"
      },
      {
        "title": "Smart India Hackathon 2024 Finalist",
        "rank": "Finalist",
        "category": "Hackathon",
        "org": "SIH 2024",
        "year": 2024
      },
      {
        "title": "CodeCode Zonals — 2nd Runner Up",
        "rank": "3rd",
        "category": "Competition",
        "org": "CodeCode",
        "year": 2025
      },
      {
        "title": "Paradox: Ghost In The Firewall — 1st Runner Up",
        "rank": "2nd",
        "category": "Competition",
        "org": "IIT Madras",
        "year": 2025
      },
      {
        "title": "Python Coding Challenge — 1st Position",
        "rank": "1st",
        "category": "Competition",
        "org": "IIT Madras",
        "year": 2025
      }
    ]
  },
  {
    "slug": "mohd-shayan-qureshi",
    "name": "Mohd. Shayan Qureshi",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Mohd_Shayan_Qureshi.webp",
    "github": "https://github.com/MohdShayan",
    "linkedin": "https://www.linkedin.com/in/mohdshayan",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Infosys",
        "year": 2025,
        "ctc": "7 LPA"
      },
      {
        "title": "1st Place — Smackathon '25",
        "rank": "1st",
        "category": "Hackathon",
        "org": "Smackathon",
        "year": 2025
      },
      {
        "title": "2nd Place — AXIS '25 Cryptocrux",
        "rank": "2nd",
        "category": "Competition",
        "org": "VNIT AXIS",
        "year": 2025
      },
      {
        "title": "2nd Place — Filecoin Orbit Hackathon",
        "rank": "2nd",
        "category": "Hackathon",
        "org": "Filecoin Orbit",
        "year": 2025
      },
      {
        "title": "VNIT Summer Internship",
        "category": "Other",
        "org": "VNIT Nagpur",
        "year": 2025
      }
    ]
  },
  {
    "slug": "aakarsh-verma",
    "name": "Aakarsh Verma",
    "role": "President",
    "domain": "Core Team",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Aakarsh_Verma.webp",
    "github": "https://github.com/aakarsh-v",
    "linkedin": "https://www.linkedin.com/in/aakarsh-verma-169088248",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Infosys",
        "year": 2025,
        "ctc": "7 LPA"
      },
      {
        "title": "SIH 2024 Finalist",
        "rank": "Finalist",
        "category": "Hackathon",
        "org": "Smart India Hackathon",
        "year": 2024
      },
      {
        "title": "VNIT Winter Internship",
        "category": "Other",
        "org": "VNIT Nagpur",
        "year": 2024
      },
      {
        "title": "Software Intern",
        "category": "Other",
        "org": "Zostel",
        "year": 2025
      }
    ]
  },
  {
    "slug": "vivian-richard-demello",
    "name": "Vivian Richard Demello",
    "role": "Tech Co-Lead",
    "domain": "Core Team",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Vivian_Richard_Demello.webp",
    "github": "https://github.com/vynride",
    "linkedin": "https://www.linkedin.com/in/viviandemello",
    "achievements": [
      {
        "title": "Rank 3 — TechNex '25",
        "rank": "3rd",
        "category": "Competition",
        "org": "TechNex",
        "year": 2025
      },
      {
        "title": "Rank 5 — SITNovate '25",
        "rank": "5th",
        "category": "Hackathon",
        "org": "SIT Nagpur",
        "year": 2025
      },
      {
        "title": "Rank 3 — GEEK ICPC 2.0",
        "rank": "3rd",
        "category": "Competition",
        "org": "GEEK ICPC",
        "year": 2025
      },
      {
        "title": "Semi-Finalist — 100x Engineers Buildathon",
        "rank": "Finalist",
        "category": "Hackathon",
        "org": "100x Engineers",
        "year": 2025
      }
    ]
  },
  {
    "slug": "mrunmayee-deshpande",
    "name": "Mrunmayee Deshpande",
    "role": "Member",
    "domain": "Member",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Mrunmayee_Deshpande.webp",
    "github": "https://github.com/MrunmayeeDeshpande",
    "linkedin": "https://www.linkedin.com/in/mrunmayee-deshpande-4812b1399",
    "achievements": [
      {
        "title": "1st Prize — State Level Debate",
        "rank": "1st",
        "category": "Event podium",
        "org": "State Level",
        "year": 2023
      },
      {
        "title": "2nd Position — MUN",
        "rank": "2nd",
        "category": "Event podium",
        "org": "Model UN",
        "year": 2020
      },
      {
        "title": "Author (2 books) & Co-author (4 books)",
        "category": "Other",
        "org": "Published Works",
        "year": 2024
      }
    ]
  },
  {
    "slug": "siddharth-dwivedi",
    "name": "Siddharth Dwivedi",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/SIDDHARTH_DWIVEDI.webp",
    "github": "https://github.com/sidd-zero",
    "linkedin": "https://www.linkedin.com/in/sidd-zero",
    "achievements": [
      {
        "title": "1st Place — TBI Ideathon",
        "rank": "1st",
        "category": "Hackathon",
        "org": "TBI",
        "year": 2025
      },
      {
        "title": "Top Performer — Hacksagon",
        "category": "Hackathon",
        "org": "IIITM Gwalior",
        "year": 2025
      },
      {
        "title": "Academic Excellence Awardee (₹10K)",
        "category": "Other",
        "org": "RBU",
        "year": 2025
      }
    ]
  },
  {
    "slug": "aaditya-hajari",
    "name": "Aaditya Hajari",
    "role": "Tech Co-Lead",
    "domain": "Core Team",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Aaditya_Hajari.webp",
    "github": "https://github.com/adityahajari14",
    "linkedin": "https://www.linkedin.com/in/aaditya-hajari",
    "achievements": [
      {
        "title": "5th Winner — SITNovate Hackathon",
        "rank": "5th",
        "category": "Hackathon",
        "org": "SIT Nagpur",
        "year": 2025
      },
      {
        "title": "Full Stack Developer Intern",
        "category": "Other",
        "org": "TechMonkeys",
        "year": 2025
      }
    ]
  },
  {
    "slug": "gurleen-kaur-dhillon",
    "name": "Gurleen Kaur Dhillon",
    "role": "Member",
    "domain": "Member",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Gurleen_Kaur_Dhillon.webp",
    "github": "https://github.com/dgurleenkaur21-creator",
    "linkedin": "https://www.linkedin.com/in/gurleen-kaur-dhillon-239193360",
    "achievements": [
      {
        "title": "Bronze Medal — Future Tech Olympiad",
        "rank": "3rd",
        "category": "Competition",
        "org": "Future Tech Olympiad",
        "year": 2024
      },
      {
        "title": "Smart India Hackathon Participant",
        "category": "Hackathon",
        "org": "SIH",
        "year": 2024
      }
    ]
  },
  {
    "slug": "moli-agrawal",
    "name": "Moli Agrawal",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Moli_Agrawal.webp",
    "github": "https://github.com/moliagrawal",
    "linkedin": "https://www.linkedin.com/in/moli-a-b99a2121b",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Opus Tech",
        "year": 2025,
        "ctc": "7 LPA"
      },
      {
        "title": "SIH 2024 Finalist",
        "rank": "Finalist",
        "category": "Hackathon",
        "org": "Smart India Hackathon",
        "year": 2024
      }
    ]
  },
  {
    "slug": "swaraj-lakhe",
    "name": "Swaraj Lakhe",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Swaraj_Lakhe.webp",
    "github": "https://github.com/Swaraj5112005",
    "linkedin": "https://www.linkedin.com/in/swarajlakhe",
    "achievements": [
      {
        "title": "Top Performer — Hacksagon",
        "category": "Hackathon",
        "org": "IIITM Gwalior",
        "year": 2025
      },
      {
        "title": "Super 30 Cohort",
        "category": "Other",
        "org": "IEEE Pune",
        "year": 2025
      }
    ]
  },
  {
    "slug": "vyakhya-goyal",
    "name": "Vyakhya Goyal",
    "role": "Events Co-Lead",
    "domain": "Core Team",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Vyakhya_Goyal.webp",
    "github": "https://github.com/vyakhyaagoyal",
    "linkedin": "https://www.linkedin.com/in/vyakhyaagoyal",
    "achievements": [
      {
        "title": "Web Developer Intern",
        "category": "Other",
        "org": "Boomin Media Agency",
        "year": 2025
      },
      {
        "title": "Full Stack Developer Intern",
        "category": "Other",
        "org": "Homeey",
        "year": 2025
      }
    ]
  },
  {
    "slug": "aaditya-gupta",
    "name": "Aaditya Gupta",
    "role": "Member",
    "domain": "Member",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Aaditya_Gupta.webp",
    "github": "https://github.com/CodeAadityaGupta",
    "linkedin": "https://www.linkedin.com/in/aaditya-gupta-73a608378",
    "achievements": [
      {
        "title": "National Rank 6 — Bloom Reasoning Olympiad",
        "rank": "6th",
        "category": "Competition",
        "org": "BloomCAP / Arihant",
        "year": 2024
      }
    ]
  },
  {
    "slug": "abhishek-angadi",
    "name": "Abhishek Angadi",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Abhishek_Angadi.webp",
    "github": "https://github.com/Shadow3456rh",
    "linkedin": "https://www.linkedin.com/in/abhishek-angadi-01212a2b4",
    "achievements": [
      {
        "title": "Cloud Computing & DevOps Intern",
        "category": "Other",
        "org": "Informatrix Ltd.",
        "year": 2024
      }
    ]
  },
  {
    "slug": "aditya-pande",
    "name": "Aditya Pande",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Infosys",
        "year": 2025,
        "ctc": "11 LPA"
      }
    ]
  },
  {
    "slug": "aditya-yadav",
    "name": "Aditya Yadav",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Aditya_Yadav.webp",
    "github": "https://github.com/aditya-7-yadav",
    "linkedin": "https://www.linkedin.com/in/aditya7yadav",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Infosys",
        "year": 2025,
        "ctc": "11 LPA"
      }
    ]
  },
  {
    "slug": "anas-khan",
    "name": "Anas Khan",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Porter",
        "year": 2025,
        "ctc": "19 LPA"
      }
    ]
  },
  {
    "slug": "ikshit-talera",
    "name": "Ikshit Talera",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Infosys",
        "year": 2025,
        "ctc": "11 LPA"
      }
    ]
  },
  {
    "slug": "kaivalya-maske",
    "name": "Kaivalya Maske",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Rank 37 — DSA Cohort",
        "category": "Competition",
        "org": "DSA Cohort",
        "year": 2025
      }
    ]
  },
  {
    "slug": "lavanya-chawla",
    "name": "Lavanya Chawla",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Infosys",
        "year": 2025,
        "ctc": "11 LPA"
      }
    ]
  },
  {
    "slug": "mushan-khan",
    "name": "Mushan Khan",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Infosys",
        "year": 2025,
        "ctc": "21 LPA"
      }
    ]
  },
  {
    "slug": "netal-sarda",
    "name": "Netal Sarda",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Business Analyst",
        "category": "Placement",
        "org": "Almashines",
        "year": 2025,
        "ctc": "8 LPA"
      }
    ]
  },
  {
    "slug": "om-chillure",
    "name": "Om Chillure",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Om_Chillure.webp",
    "github": "https://github.com/OmChillure",
    "linkedin": "https://www.linkedin.com/in/omchillure",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "xAI",
        "year": 2025,
        "ctc": "50+ LPA"
      }
    ]
  },
  {
    "slug": "pranit-rathkanthiwar",
    "name": "Pranit Rathkanthiwar",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Pranit_Rathkanthiwar.webp",
    "github": "https://github.com/itspranit",
    "linkedin": "https://www.linkedin.com/in/pranit-rathkanthiwar",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "PTC",
        "year": 2025,
        "ctc": "14 LPA"
      }
    ]
  },
  {
    "slug": "prathamesh-rajbhoj",
    "name": "Prathamesh Rajbhoj",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "SDE 1",
        "category": "Placement",
        "org": "Kickdrum",
        "year": 2025,
        "ctc": "16 LPA"
      }
    ]
  },
  {
    "slug": "s-a-balaji",
    "name": "S. A. Balaji",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/S.A.BALAJI.webp",
    "github": "https://github.com/framesxsab",
    "linkedin": "https://www.linkedin.com/in/singana-akhileswara-balaji",
    "achievements": [
      {
        "title": "2nd Place — CodeCon",
        "rank": "2nd",
        "category": "Competition",
        "org": "CodeCon",
        "year": 2025
      }
    ]
  },
  {
    "slug": "shubham-agarwal",
    "name": "Shubham Agarwal",
    "role": "Executive",
    "domain": "Executive",
    "photo": "https://thecodebreakers2k25.vercel.app/team/Shubham_Agarwal.webp",
    "github": "https://github.com/agarshub",
    "linkedin": "https://www.linkedin.com/in/shubham-agarwal-b7b353307",
    "achievements": [
      {
        "title": "Buildathon — ADI Hacker House",
        "category": "Hackathon",
        "org": "ArweaveIndia",
        "year": 2025
      }
    ]
  },
  {
    "slug": "suyog-parkhi",
    "name": "Suyog Parkhi",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Product Engineer",
        "category": "Placement",
        "org": "Juspay",
        "year": 2025,
        "ctc": "21 LPA"
      }
    ]
  },
  {
    "slug": "tejas-singh",
    "name": "Tejas Singh",
    "role": "TCB Contributor",
    "domain": "Contributor",
    "achievements": [
      {
        "title": "Software Engineer",
        "category": "Placement",
        "org": "Infosys",
        "year": 2025,
        "ctc": "11 LPA"
      }
    ]
  }
];

export function getMemberWins(member: Member): number {
  return member.achievements.length;
}

export function getTopCategory(
  member: Member,
  activeCategory?: Category | "All",
): Category {
  if (activeCategory && activeCategory !== "All") {
    if (member.achievements.some((a) => a.category === activeCategory)) {
      return activeCategory;
    }
  }
  const counts = new Map<Category, number>();
  for (const a of member.achievements) {
    counts.set(a.category, (counts.get(a.category) ?? 0) + 1);
  }
  let best: Category = member.achievements[0]?.category ?? "Other";
  let bestCount = -1;
  for (const cat of CATEGORIES) {
    const c = counts.get(cat) ?? 0;
    if (c > bestCount) {
      bestCount = c;
      best = cat;
    }
  }
  return best;
}

export function getAvailableYears(membersList: readonly Member[] = MEMBERS): number[] {
  const years = new Set<number>();
  for (const m of membersList) {
    for (const a of m.achievements) {
      years.add(a.year);
    }
  }
  return [...years].sort((a, b) => b - a);
}
