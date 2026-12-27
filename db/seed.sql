BEGIN;

INSERT INTO students (full_name, student_number, email)
VALUES
    ('Balnur Oraztay', 'ID252146', 'balnur@example.com'),
    ('Aigerim Sadykova', 'ST002', 'aigerim@example.com'),
    ('Dias Omarov', 'ST003', 'dias@example.com'),
    ('Aruzhan Karimova', 'ST004', 'aruzhan@example.com'),
    ('Alikhan Asanov', 'ST005', 'alikhan@example.com')
ON CONFLICT (student_number) DO NOTHING;

INSERT INTO clubs
    (id, name, category, description, meeting_day, room, max_members)
VALUES
    ('a1000000-0000-4000-8000-000000000001',
     'Programming Club', 'Technology',
     'Coding and software development.',
     'Monday', 'B201', 30),

    ('a1000000-0000-4000-8000-000000000002',
     'Volleyball Club', 'Sports',
     'Volleyball training and competitions.',
     'Tuesday', 'Gym 1', 24),

    ('a1000000-0000-4000-8000-000000000003',
     'Debate Club', 'Academic',
     'Public speaking and debate practice.',
     'Wednesday', 'C105', 25),

    ('a1000000-0000-4000-8000-000000000004',
     'Music Club', 'Arts',
     'Music practice and performances.',
     'Thursday', 'A302', 20),

    ('a1000000-0000-4000-8000-000000000005',
     'Robotics Club', 'Technology',
     'Robotics and engineering projects.',
     'Friday', 'B305', 18),

    ('a1000000-0000-4000-8000-000000000006',
     'English Speaking Club', 'Academic',
     'English communication practice.',
     'Monday', 'C204', 35),

    ('a1000000-0000-4000-8000-000000000007',
     'Photography Club', 'Arts',
     'Photography and visual storytelling.',
     'Saturday', 'A108', 15),

    ('a1000000-0000-4000-8000-000000000008',
     'Volunteer Club', 'Social',
     'Charity and community events.',
     'Friday', 'C301', 40),

    ('a1000000-0000-4000-8000-000000000009',
     'Chess Club', 'Sports',
     'Chess practice and tournaments.',
     'Wednesday', 'B102', 20),

    ('a1000000-0000-4000-8000-000000000010',
     'Dance Club', 'Arts',
     'Dance training and performances.',
     'Thursday', 'Gym 2', 25)
ON CONFLICT (id) DO NOTHING;

INSERT INTO memberships (student_id, club_id, role)
SELECT s.id, c.id, v.role
FROM (
    VALUES
        ('balnur@example.com', 'Programming Club', 'lead'),
        ('balnur@example.com', 'Volleyball Club', 'member'),
        ('aigerim@example.com', 'Music Club', 'member'),
        ('dias@example.com', 'Programming Club', 'member'),
        ('aruzhan@example.com', 'Volunteer Club', 'lead'),
        ('alikhan@example.com', 'Robotics Club', 'member'),
        ('dias@example.com', 'Chess Club', 'member')
) AS v(email, club_name, role)
JOIN students s ON s.email = v.email
JOIN clubs c ON c.name = v.club_name
ON CONFLICT (student_id, club_id) DO NOTHING;

UPDATE clubs
SET current_members = (
    SELECT COUNT(*)
    FROM memberships
    WHERE memberships.club_id = clubs.id
);

COMMIT;