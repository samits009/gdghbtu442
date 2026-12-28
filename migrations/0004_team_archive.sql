CREATE TABLE IF NOT EXISTS past_team_members (
  id TEXT PRIMARY KEY,
  cohort TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  branch TEXT NOT NULL,
  image TEXT NOT NULL,
  linkedin_href TEXT NOT NULL,
  slide INTEGER,
  announcement_url TEXT,
  accent_color TEXT NOT NULL DEFAULT '#4285f4',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_past_team_cohort ON past_team_members (cohort DESC, sort_order ASC);

INSERT OR IGNORE INTO past_team_members (id, cohort, name, role, branch, image, linkedin_href, slide, announcement_url, accent_color, sort_order) VALUES
('archive-2025-26-prateek-srivastava', '2025-26', 'Prateek Srivastava', 'GDG Lead', 'ET', '/api/assets/team/archive/2025-26/prateek-srivastava.webp', 'https://www.linkedin.com/in/prateekxai/', 1, 'https://www.instagram.com/p/DOLuGp2Ewn0/', '#4285f4', 0),
('archive-2025-26-lakshya-baranwal', '2025-26', 'Lakshya Baranwal', 'Competitive Programming & AI/ML Lead', 'IT', '/api/assets/team/archive/2025-26/lakshya-baranwal.webp', 'https://www.linkedin.com/in/lakshya-baranwal/', 2, 'https://www.instagram.com/p/DOLuGp2Ewn0/', '#ea4335', 1),
('archive-2025-26-madhav-bansal', '2025-26', 'Madhav Bansal', 'Web Lead', 'IT', '/api/assets/team/archive/2025-26/madhav-bansal.webp', 'https://www.linkedin.com/in/madhav-bansal-44a1522bb/', 3, 'https://www.instagram.com/p/DOLuGp2Ewn0/', '#fbbc05', 2),
('archive-2025-26-kedar-dixit', '2025-26', 'Kedar Dixit', 'Cyber Security & Embedded Systems Lead', 'IT', '/api/assets/team/archive/2025-26/kedar-dixit.webp', 'https://www.linkedin.com/in/kedar-dixit-26b296334/', 4, 'https://www.instagram.com/p/DOLuGp2Ewn0/', '#34a853', 3),
('archive-2025-26-akshat-awasthi', '2025-26', 'Akshat Awasthi', 'Competitive Programming Lead', 'CSE', '/api/assets/team/archive/2025-26/akshat-awasthi.webp', 'https://www.linkedin.com/in/awasthi-akshat/', 5, 'https://www.instagram.com/p/DOLuGp2Ewn0/', '#4285f4', 4),
('archive-2025-26-harsh-agarwal', '2025-26', 'Harsh Agarwal', 'Android Lead', 'IT', '/api/assets/team/archive/2025-26/harsh-agrawal.webp', 'https://www.linkedin.com/in/harsh-agrawal-47b460284/', 6, 'https://www.instagram.com/p/DOLuGp2Ewn0/', '#ea4335', 5),
('archive-2025-26-naimish-kumar-pal', '2025-26', 'Naimish Kumar Pal', 'PR & Marketing', 'EE', '/api/assets/team/archive/2025-26/naimish-kumar-pal.webp', 'https://www.linkedin.com/in/naimish-hbtu/', 7, 'https://www.instagram.com/p/DOLuGp2Ewn0/', '#fbbc05', 6),
('archive-2025-26-dushyant-singh', '2025-26', 'Dushyant Singh', 'Event Management', 'EE', '/api/assets/team/archive/2025-26/dushyant-singh.webp', 'https://www.linkedin.com/in/dushyant-singh-kushwaha/', 8, 'https://www.instagram.com/p/DOLuGp2Ewn0/', '#34a853', 7);
