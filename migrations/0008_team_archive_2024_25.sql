UPDATE past_team_members
SET image = replace(image, '/api/assets/team/archive/', '/api/assets/team/')
WHERE cohort = '2025-26' AND image IN (
  '/api/assets/team/archive/2025-26/akshat-awasthi.webp',
  '/api/assets/team/archive/2025-26/dushyant-singh.webp',
  '/api/assets/team/archive/2025-26/harsh-agrawal.webp',
  '/api/assets/team/archive/2025-26/kedar-dixit.webp',
  '/api/assets/team/archive/2025-26/lakshya-baranwal.webp',
  '/api/assets/team/archive/2025-26/madhav-bansal.webp',
  '/api/assets/team/archive/2025-26/naimish-kumar-pal.webp',
  '/api/assets/team/archive/2025-26/prateek-srivastava.webp'
);

INSERT OR IGNORE INTO past_team_members
  (id, cohort, name, role, branch, image, linkedin_href, slide, announcement_url, accent_color, sort_order)
VALUES
  ('archive-2024-25-hanshika-gupta', '2024-25', 'Hanshika Gupta', 'GDSC Lead', 'IT', '/api/assets/team/2024-25/hanshika-gupta.webp', '', 1, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#4285f4', 0),
  ('archive-2024-25-shubham-tyagi', '2024-25', 'Shubham Tyagi', 'DSA / CP', 'CSE', '/api/assets/team/2024-25/shubham-tyagi.webp', '', 3, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#ea4335', 1),
  ('archive-2024-25-mohammad-tauqeer', '2024-25', 'Mohammad Tauqeer', 'DSA / CP', 'Mechanical', '/api/assets/team/2024-25/mohammad-tauqeer.webp', '', 3, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#fbbc05', 2),
  ('archive-2024-25-priyanshu-yadav', '2024-25', 'Priyanshu Yadav', 'Web Development', 'ET', '/api/assets/team/2024-25/priyanshu-yadav.webp', '', 4, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#34a853', 3),
  ('archive-2024-25-ansh-sharma', '2024-25', 'Ansh Sharma', 'Events', 'EE', '/api/assets/team/2024-25/ansh-sharma.webp', '', 4, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#4285f4', 4),
  ('archive-2024-25-prashant-singh', '2024-25', 'Prashant Singh', 'App Development & Cloud', 'IT', '/api/assets/team/2024-25/prashant-singh.webp', '', 5, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#ea4335', 5),
  ('archive-2024-25-ishu-vishwakarma', '2024-25', 'Ishu Vishwakarma', 'UI / UX', 'ET', '/api/assets/team/2024-25/ishu-vishwakarma.webp', '', 5, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#fbbc05', 6),
  ('archive-2024-25-anurag-upadhayay', '2024-25', 'Anurag Upadhayay', 'AI / ML / DL', 'CSE', '/api/assets/team/2024-25/anurag-upadhayay.webp', '', 6, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#34a853', 7),
  ('archive-2024-25-vasu-agarwal', '2024-25', 'Vasu Agarwal', 'AI / ML / DL', 'IT', '/api/assets/team/2024-25/vasu-agarwal.webp', '', 6, 'https://www.instagram.com/p/C_sOn5uTgxY/', '#4285f4', 8);
