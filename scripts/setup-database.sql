-- Create enum for user roles
CREATE TYPE user_role AS ENUM ('patient', 'doctor', 'admin');

-- Create enum for access methods
CREATE TYPE access_method AS ENUM ('qr_code', 'health_id', 'direct');

-- Create users table extension (profiles for Supabase Auth)
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'patient',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create patient_profiles table
CREATE TABLE IF NOT EXISTS patient_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES user_profiles(id) ON DELETE CASCADE,
  health_id TEXT UNIQUE NOT NULL DEFAULT gen_random_uuid()::text,
  -- Personal Information
  date_of_birth DATE,
  blood_type VARCHAR(5),
  -- Medical Information
  allergies TEXT,
  medical_conditions TEXT,
  chronic_conditions TEXT,
  current_medications JSONB DEFAULT '[]'::jsonb,
  implants TEXT,
  recent_surgeries TEXT,
  -- Emergency Contacts (JSONB array for multiple contacts)
  emergency_contacts JSONB DEFAULT '[]'::jsonb,
  -- Additional Information
  additional_notes TEXT,
  -- Emergency Access
  emergency_access_token UUID NOT NULL DEFAULT gen_random_uuid(),
  is_public BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create access_logs table
CREATE TABLE IF NOT EXISTS access_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  accessed_by_doctor TEXT,
  access_method access_method NOT NULL,
  accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_patient_profiles_user_id ON patient_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_patient_profiles_health_id ON patient_profiles(health_id);
CREATE INDEX IF NOT EXISTS idx_patient_profiles_emergency_token ON patient_profiles(emergency_access_token);
CREATE INDEX IF NOT EXISTS idx_access_logs_patient_id ON access_logs(patient_id);
CREATE INDEX IF NOT EXISTS idx_access_logs_accessed_at ON access_logs(accessed_at);
CREATE INDEX IF NOT EXISTS idx_user_profiles_role ON user_profiles(role);

-- Enable Row Level Security (RLS)
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE patient_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_profiles
CREATE POLICY "Users can read their own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON user_profiles
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for patient_profiles
CREATE POLICY "Patients can read their own profile" ON patient_profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Patients can update their own profile" ON patient_profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Doctors can read public profiles" ON patient_profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE user_profiles.id = auth.uid() 
      AND user_profiles.role = 'doctor'
    ) AND is_public = true
  );

CREATE POLICY "Admins can read all profiles" ON patient_profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE user_profiles.id = auth.uid() 
      AND user_profiles.role = 'admin'
    )
  );

-- RLS Policies for access_logs
CREATE POLICY "Users can read their own access logs" ON access_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM patient_profiles 
      WHERE patient_profiles.id = access_logs.patient_id 
      AND patient_profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can read all access logs" ON access_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE user_profiles.id = auth.uid() 
      AND user_profiles.role = 'admin'
    )
  );

CREATE POLICY "Anyone can insert access logs" ON access_logs
  FOR INSERT WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_patient_profiles_updated_at
BEFORE UPDATE ON patient_profiles
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_profiles_updated_at
BEFORE UPDATE ON user_profiles
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
