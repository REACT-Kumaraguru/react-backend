import { pool } from './db.js';

/** Idempotent — safe on every startup (existing DBs without new columns). */
export async function runMigrations() {
  await pool.query(`
    ALTER TABLE applications ADD COLUMN IF NOT EXISTS dob DATE;
    ALTER TABLE applications ADD COLUMN IF NOT EXISTS password_hash TEXT;
    ALTER TABLE applications ADD COLUMN IF NOT EXISTS decided_at TIMESTAMPTZ;
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS od_submissions (
      id SERIAL PRIMARY KEY,
      application_id INT NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
      subject TEXT NOT NULL DEFAULT '',
      salutation VARCHAR(10) NOT NULL DEFAULT 'Madam',
      student_name VARCHAR(255) NOT NULL DEFAULT '',
      register_number VARCHAR(80),
      department_year TEXT,
      od_category VARCHAR(30) NOT NULL DEFAULT 'SPECIAL_ON_DUTY',
      from_date DATE NOT NULL,
      to_date DATE NOT NULL,
      schedule_type VARCHAR(20) NOT NULL DEFAULT 'ONLY_CLASS',
      exclude_sundays BOOLEAN NOT NULL DEFAULT true,
      week_hours JSONB NOT NULL DEFAULT '{}',
      description_1 TEXT,
      description_2 TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'DRAFT',
      admin_notes TEXT,
      sent_at TIMESTAMPTZ,
      decided_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_od_submissions_app ON od_submissions(application_id);
    CREATE INDEX IF NOT EXISTS idx_od_submissions_status ON od_submissions(status);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS workplace_roles (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  await pool.query(`
    ALTER TABLE applications ADD COLUMN IF NOT EXISTS workplace_role_id INT REFERENCES workplace_roles(id);
  `);
  await pool.query(`
    UPDATE workplace_roles SET name = 'RIACT - FELLOWSHIP'
    WHERE name = 'REACT - FELLOWSHIP'
      AND NOT EXISTS (SELECT 1 FROM workplace_roles WHERE name = 'RIACT - FELLOWSHIP');
  `);
  await pool.query(`
    INSERT INTO workplace_roles (name, sort_order) VALUES
      ('RIACT - FELLOWSHIP', 1),
      ('SOFTWARE TEAM', 2),
      ('MANAGEMENT TEAM', 3),
      ('RESEARCH', 4)
    ON CONFLICT (name) DO NOTHING;
  `);
  await pool.query(`
    ALTER TABLE applications ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true;
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_accounts (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_admin_accounts_email ON admin_accounts (lower(email));
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS riskm_submissions (
      id SERIAL PRIMARY KEY,
      application_id INT NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
      project_title TEXT NOT NULL DEFAULT '',
      team_name TEXT NOT NULL DEFAULT '',
      status VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
      payload JSONB NOT NULL DEFAULT '{}',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_riskm_app ON riskm_submissions(application_id);
    CREATE INDEX IF NOT EXISTS idx_riskm_status ON riskm_submissions(status);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS programmes (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL DEFAULT '',
      tagline TEXT,
      audience TEXT,
      duration TEXT,
      format TEXT,
      description TEXT,
      cta_label TEXT,
      link_url TEXT,
      coming_soon BOOLEAN NOT NULL DEFAULT false,
      accent_color VARCHAR(32),
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_programmes_sort ON programmes (sort_order, id);
  `);

  await pool.query(`
    ALTER TABLE programmes ADD COLUMN IF NOT EXISTS footnote TEXT;
    ALTER TABLE programmes ADD COLUMN IF NOT EXISTS bullets JSONB NOT NULL DEFAULT '[]';
    ALTER TABLE programmes ADD COLUMN IF NOT EXISTS meta_stats JSONB NOT NULL DEFAULT '[]';
  `);

  await pool.query(`
    ALTER TABLE programmes ADD COLUMN IF NOT EXISTS card_data JSONB NOT NULL DEFAULT '{}';
    ALTER TABLE programmes ADD COLUMN IF NOT EXISTS category TEXT;
    ALTER TABLE programmes ADD COLUMN IF NOT EXISTS theme VARCHAR(20) DEFAULT 'orange';
    ALTER TABLE programmes ADD COLUMN IF NOT EXISTS slug VARCHAR(160);
  `);
  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_programmes_slug_unique ON programmes (lower(slug))
    WHERE slug IS NOT NULL AND length(trim(slug)) > 0;
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS programme_form_submissions (
      id SERIAL PRIMARY KEY,
      programme_id INT NOT NULL REFERENCES programmes(id) ON DELETE CASCADE,
      payload JSONB NOT NULL DEFAULT '{}',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_prog_form_sub_prog ON programme_form_submissions (programme_id);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS field_projects (
      id SERIAL PRIMARY KEY,
      sort_order INT NOT NULL DEFAULT 0,
      card_data JSONB NOT NULL DEFAULT '{}',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_field_projects_sort ON field_projects (sort_order, id);
  `);
  await pool.query(`
    ALTER TABLE applications ADD COLUMN IF NOT EXISTS gender VARCHAR(10);
    ALTER TABLE applications ADD COLUMN IF NOT EXISTS register_number VARCHAR(50);

    CREATE TABLE IF NOT EXISTS profile_update_requests (
      id SERIAL PRIMARY KEY,
      application_id INT NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
      old_data JSONB NOT NULL,
      new_data JSONB NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
      created_at TIMESTAMPTZ DEFAULT NOW(),
      decided_at TIMESTAMPTZ,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_profile_req_app ON profile_update_requests(application_id);
    CREATE INDEX IF NOT EXISTS idx_profile_req_status ON profile_update_requests(status);
  `);
  
  await pool.query(`
    CREATE TABLE IF NOT EXISTS pbl_attendance_logs (
      id SERIAL PRIMARY KEY,
      date DATE NOT NULL,
      day VARCHAR(20) NOT NULL,
      period VARCHAR(10) NOT NULL,
      roll_number VARCHAR(50) NOT NULL,
      name VARCHAR(255) NOT NULL,
      department VARCHAR(50) NOT NULL,
      status VARCHAR(20) NOT NULL,
      submitted_by VARCHAR(255) NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_pbl_attendance_date ON pbl_attendance_logs (date);
    CREATE INDEX IF NOT EXISTS idx_pbl_attendance_roll ON pbl_attendance_logs (roll_number);
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS fellowship_students (
      id SERIAL PRIMARY KEY,
      roll_number VARCHAR(50) UNIQUE NOT NULL,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      department VARCHAR(50),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_fellowship_students_email ON fellowship_students (lower(email));

    CREATE TABLE IF NOT EXISTS fellowship_teams (
      id SERIAL PRIMARY KEY,
      team_name VARCHAR(150) NOT NULL,
      project_title VARCHAR(255) NOT NULL,
      problem_statement TEXT NOT NULL,
      domain VARCHAR(100),
      created_by_email VARCHAR(255) NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS fellowship_team_members (
      id SERIAL PRIMARY KEY,
      team_id INTEGER REFERENCES fellowship_teams(id) ON DELETE RESTRICT,
      student_email VARCHAR(255) NOT NULL,
      roll_number VARCHAR(50) NOT NULL,
      name VARCHAR(255) NOT NULL,
      joined_at TIMESTAMPTZ DEFAULT NOW(),
      CONSTRAINT unique_student_per_team UNIQUE (team_id, student_email)
    );
    CREATE INDEX IF NOT EXISTS idx_fellowship_member_team ON fellowship_team_members (team_id);
    CREATE INDEX IF NOT EXISTS idx_fellowship_member_email ON fellowship_team_members (lower(student_email));

    CREATE TABLE IF NOT EXISTS fellowship_attendance_logs (
      id SERIAL PRIMARY KEY,
      date DATE NOT NULL,
      period VARCHAR(50) NOT NULL,
      student_email VARCHAR(255) NOT NULL,
      roll_number VARCHAR(50) NOT NULL,
      name VARCHAR(255) NOT NULL,
      team_id INTEGER REFERENCES fellowship_teams(id) ON DELETE SET NULL,
      team_name VARCHAR(150),
      status VARCHAR(20) NOT NULL DEFAULT 'PRESENT',
      work_summary TEXT NOT NULL,
      submitted_at TIMESTAMPTZ DEFAULT NOW(),
      CONSTRAINT unique_student_date_period UNIQUE (date, period, student_email)
    );
    CREATE INDEX IF NOT EXISTS idx_fellowship_att_date ON fellowship_attendance_logs (date);
    CREATE INDEX IF NOT EXISTS idx_fellowship_att_period ON fellowship_attendance_logs (period);
    CREATE INDEX IF NOT EXISTS idx_fellowship_att_student ON fellowship_attendance_logs (lower(student_email));

    ALTER TABLE fellowship_attendance_logs ADD COLUMN IF NOT EXISTS late_minutes INTEGER DEFAULT 0;
    ALTER TABLE fellowship_attendance_logs ADD COLUMN IF NOT EXISTS approved_by VARCHAR(255);
    ALTER TABLE fellowship_attendance_logs ADD COLUMN IF NOT EXISTS decided_at TIMESTAMPTZ;

    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS phone VARCHAR(30);
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS year_of_study VARCHAR(30);
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS dob DATE;
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS gender VARCHAR(20);
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS blood_group VARCHAR(10);
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS status VARCHAR(30) DEFAULT 'APPROVED';
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS decided_by VARCHAR(255);
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS decided_at TIMESTAMPTZ;
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS regularized_slot VARCHAR(100);
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS regularized_start_time VARCHAR(20);
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS regularized_end_time VARCHAR(20);
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS regularized_days VARCHAR(100) DEFAULT 'Mon,Tue,Wed,Thu,Fri';
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS is_regularized BOOLEAN DEFAULT false;
    ALTER TABLE fellowship_students ADD COLUMN IF NOT EXISTS custom_slots JSONB DEFAULT '[]';

    CREATE TABLE IF NOT EXISTS fellowship_team_progress (
      id SERIAL PRIMARY KEY,
      team_id INTEGER NOT NULL REFERENCES fellowship_teams(id) ON DELETE CASCADE,
      progress_type VARCHAR(20) NOT NULL, -- 'DAILY' or 'WEEKLY'
      date_or_week VARCHAR(50) NOT NULL,
      tasks_completed TEXT NOT NULL,
      blockers_or_challenges TEXT,
      next_plan TEXT,
      demo_link VARCHAR(500),
      submitted_by_name VARCHAR(255) NOT NULL,
      submitted_by_email VARCHAR(255) NOT NULL,
      submitted_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_team_progress_team ON fellowship_team_progress (team_id);
    CREATE INDEX IF NOT EXISTS idx_team_progress_type ON fellowship_team_progress (progress_type);
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS interest_submissions (
      id SERIAL PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      email VARCHAR(255) NOT NULL,
      linkedin VARCHAR(500) NOT NULL,
      affiliation VARCHAR(300) NOT NULL,
      is_student BOOLEAN NOT NULL,
      resume_file VARCHAR(255),
      resume_original_name VARCHAR(255),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_interest_submissions_created ON interest_submissions (created_at DESC);
    ALTER TABLE interest_submissions ADD COLUMN IF NOT EXISTS interest_role VARCHAR(40);
  `);
  // v2: Nilgiri Impact Challenge form. Branch answers live in `answers`;
  // the v1 columns (linkedin, affiliation, is_student, interest_role) are kept for old rows.
  await pool.query(`
    ALTER TABLE interest_submissions ALTER COLUMN linkedin DROP NOT NULL;
    ALTER TABLE interest_submissions ALTER COLUMN affiliation DROP NOT NULL;
    ALTER TABLE interest_submissions ALTER COLUMN is_student DROP NOT NULL;
    ALTER TABLE interest_submissions ADD COLUMN IF NOT EXISTS city VARCHAR(200);
    ALTER TABLE interest_submissions ADD COLUMN IF NOT EXISTS applicant_type VARCHAR(40);
    ALTER TABLE interest_submissions ADD COLUMN IF NOT EXISTS answers JSONB NOT NULL DEFAULT '{}';
    ALTER TABLE interest_submissions ADD COLUMN IF NOT EXISTS consent BOOLEAN NOT NULL DEFAULT false;
  `);
  // Aquabyte booth visitor form (/aquabyte-connect).
  await pool.query(`
    CREATE TABLE IF NOT EXISTS event_visitors (
      id SERIAL PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      company VARCHAR(300) NOT NULL,
      designation VARCHAR(200),
      email VARCHAR(255),
      phone VARCHAR(30),
      connect VARCHAR(60) NOT NULL,
      interests TEXT[] NOT NULL DEFAULT '{}',
      note TEXT,
      event VARCHAR(200) NOT NULL,
      consent BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_event_visitors_created ON event_visitors (created_at DESC);
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS social_eoi_submissions (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(200) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      location VARCHAR(200) NOT NULL,
      qualification VARCHAR(100) NOT NULL,
      college VARCHAR(300) NOT NULL,
      graduation_year VARCHAR(20) NOT NULL,
      areas TEXT[] NOT NULL DEFAULT '{}',
      experience TEXT,
      motivation TEXT NOT NULL,
      available_from DATE NOT NULL,
      duration VARCHAR(40) NOT NULL,
      linkedin VARCHAR(500),
      declaration BOOLEAN NOT NULL DEFAULT false,
      resume_file VARCHAR(255),
      resume_original_name VARCHAR(255),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_social_eoi_submissions_created ON social_eoi_submissions (created_at DESC);
  `);
  // RIACT internship expression of interest (/internships-ki).
  await pool.query(`
    CREATE TABLE IF NOT EXISTS internship_applications (
      id SERIAL PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      level VARCHAR(20) NOT NULL,
      institution VARCHAR(300) NOT NULL,
      degree VARCHAR(200) NOT NULL,
      year_of_study VARCHAR(20) NOT NULL,
      domain_first VARCHAR(200) NOT NULL,
      domain_second VARCHAR(200),
      motivation TEXT NOT NULL,
      experience TEXT,
      availability VARCHAR(200) NOT NULL,
      linkedin VARCHAR(500),
      portfolio VARCHAR(500),
      resume_file VARCHAR(255),
      resume_original_name VARCHAR(255),
      consent BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_internship_applications_created ON internship_applications (created_at DESC);
  `);
}

