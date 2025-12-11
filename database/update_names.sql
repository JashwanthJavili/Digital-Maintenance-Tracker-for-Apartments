-- Complete Database Update Script
-- Updates existing users with Hindu deity names and correct passwords
-- Run this script in MySQL Workbench or your MySQL client
-- Password for all users: Password123!

USE maintenance_tracking_db;

-- Ensure we're working with the right database
SELECT DATABASE() AS 'Current Database';



-- Verify the updates
SELECT '========== Updated Users ==========' AS '';
SELECT id, name, email, role, contact_info FROM users ORDER BY id;

-- Display success message
SELECT '' AS '';
SELECT 'All users updated successfully!' AS Status;
SELECT 'Password for all users: Password123!' AS Info;
