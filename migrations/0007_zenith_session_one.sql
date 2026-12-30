UPDATE events
SET type = 'Session 1',
    details_json = json_set(
      COALESCE(details_json, '{}'),
      '$.sessionTitle', 'From Campus to Corporate with Raj Gautam'
    )
WHERE slug = 'zenith';
