-- Migration: Add feedback_comment column to requests table
-- Run this if your database already exists and you need to add the feedback_comment column

USE maintenance_tracking_db;

ALTER TABLE requests 
ADD COLUMN IF NOT EXISTS feedback_comment TEXT NULL 
AFTER feedback_rating;

