CREATE TABLE IF NOT EXISTS students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    student_number TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS clubs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL CHECK (
        category IN (
            'Technology', 'Sports',
            'Academic', 'Arts', 'Social'
        )
    ),
    description TEXT NOT NULL,
    meeting_day TEXT NOT NULL CHECK (
        meeting_day IN (
            'Monday', 'Tuesday', 'Wednesday',
            'Thursday', 'Friday', 'Saturday',
            'Sunday'
        )
    ),
    room TEXT NOT NULL,
    max_members INTEGER NOT NULL CHECK (max_members > 0),
    current_members INTEGER NOT NULL DEFAULT 0
        CHECK (current_members >= 0 AND current_members <= max_members),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL
        REFERENCES students(id) ON DELETE RESTRICT,
    club_id UUID NOT NULL
        REFERENCES clubs(id) ON DELETE RESTRICT,
    role TEXT NOT NULL DEFAULT 'member'
        CHECK (role IN ('member', 'lead')),
    joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (student_id, club_id)
);

CREATE INDEX IF NOT EXISTS idx_memberships_student
    ON memberships(student_id);

CREATE INDEX IF NOT EXISTS idx_memberships_club
    ON memberships(club_id);

CREATE INDEX IF NOT EXISTS idx_clubs_name
    ON clubs(name);