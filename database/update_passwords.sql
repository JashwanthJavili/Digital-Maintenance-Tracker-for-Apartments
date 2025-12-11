-- Update all user passwords to 'password123' hashed with bcrypt
-- Hash: $2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy

UPDATE users SET password = '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy' WHERE id = 1;
UPDATE users SET password = '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy' WHERE id = 2;
UPDATE users SET password = '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy' WHERE id = 3;
UPDATE users SET password = '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy' WHERE id = 4;
UPDATE users SET password = '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy' WHERE id = 5;

-- Verify the update
SELECT id, name, email, role FROM users;
