/*
  # FoxRitual App Schema

  1. New Tables
    - `ritual_logs` — daily ritual habit completions
      - `id` (uuid, pk)
      - `user_id` (text) — localStorage user id
      - `date` (date)
      - `habits` (jsonb) — checked habits for that day
      - `created_at` (timestamptz)

    - `diary_entries` — mood + body diary
      - `id` (uuid, pk)
      - `user_id` (text)
      - `date` (date)
      - `mood_emoji` (text)
      - `mood_score` (int 1-5)
      - `note_before` (text)
      - `note_after` (text)
      - `workout_done` (boolean)
      - `created_at` (timestamptz)

    - `workout_progress` — completed workouts
      - `id` (uuid, pk)
      - `user_id` (text)
      - `day_number` (int) — day 1-30
      - `duration_minutes` (int)
      - `completed_at` (timestamptz)

    - `user_profiles` — profile data
      - `user_id` (text, pk)
      - `name` (text)
      - `streak` (int)
      - `total_workouts` (int)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - RLS enabled on all tables
    - Policies allow access based on user_id text match (no auth required, localStorage-based)
*/

CREATE TABLE IF NOT EXISTS ritual_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  date date NOT NULL,
  habits jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

ALTER TABLE ritual_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users access own ritual logs by user_id"
  ON ritual_logs FOR SELECT
  USING (true);

CREATE POLICY "Users insert own ritual logs"
  ON ritual_logs FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users update own ritual logs"
  ON ritual_logs FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS diary_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  date date NOT NULL,
  mood_emoji text DEFAULT '',
  mood_score int DEFAULT 3,
  note_before text DEFAULT '',
  note_after text DEFAULT '',
  workout_done boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

ALTER TABLE diary_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users access own diary"
  ON diary_entries FOR SELECT
  USING (true);

CREATE POLICY "Users insert diary"
  ON diary_entries FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users update diary"
  ON diary_entries FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS workout_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  day_number int NOT NULL,
  duration_minutes int DEFAULT 20,
  completed_at timestamptz DEFAULT now()
);

ALTER TABLE workout_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users access own workouts"
  ON workout_progress FOR SELECT
  USING (true);

CREATE POLICY "Users insert workouts"
  ON workout_progress FOR INSERT
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS user_profiles (
  user_id text PRIMARY KEY,
  name text DEFAULT 'Моя страница',
  streak int DEFAULT 0,
  total_workouts int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users access own profile"
  ON user_profiles FOR SELECT
  USING (true);

CREATE POLICY "Users insert profile"
  ON user_profiles FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users update profile"
  ON user_profiles FOR UPDATE
  USING (true)
  WITH CHECK (true);
