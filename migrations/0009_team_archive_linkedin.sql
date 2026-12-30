UPDATE past_team_members
SET linkedin_href = CASE id
  WHEN 'archive-2024-25-hanshika-gupta' THEN 'https://www.linkedin.com/in/hanshika-gupta-71b16125b/'
  WHEN 'archive-2024-25-shubham-tyagi' THEN 'https://www.linkedin.com/in/shubham-tyagi-860542264/'
  WHEN 'archive-2024-25-mohammad-tauqeer' THEN 'https://www.linkedin.com/in/mohammad-tauqeer-a-642702258/'
  WHEN 'archive-2024-25-priyanshu-yadav' THEN 'https://www.linkedin.com/in/priyanshuhbti/'
  WHEN 'archive-2024-25-ansh-sharma' THEN 'https://www.linkedin.com/in/ansh-sharma-526660327/'
  WHEN 'archive-2024-25-prashant-singh' THEN 'https://www.linkedin.com/in/prashant-singh-269050267/'
  WHEN 'archive-2024-25-ishu-vishwakarma' THEN 'https://www.linkedin.com/in/1shu/'
  WHEN 'archive-2024-25-anurag-upadhayay' THEN 'https://www.linkedin.com/in/anuragfx818/'
  WHEN 'archive-2024-25-vasu-agarwal' THEN 'https://www.linkedin.com/in/vasu-aggarwal-28bb53257/'
  ELSE linkedin_href
END
WHERE cohort = '2024-25' AND linkedin_href = '';
