# HealthAccess - Emergency Health Profile System

A professional healthcare emergency access website that allows patients to create secure health profiles and enables emergency responders to quickly access critical medical information via QR codes.

## Features

### Patient Features
- **User Registration & Authentication** - Secure signup and login with email confirmation
- **Health Profile Management** - Create and update comprehensive health profiles including blood type, allergies, medications, and emergency contacts
- **QR Code Generation** - Unique emergency QR codes that link to the patient's health profile
- **Emergency Token** - Secure tokens for emergency responders to access profiles
- **Access Logs** - View all instances when your profile was accessed
- **Dashboard** - Central hub to manage all health information

### Emergency Responder Features
- **Quick Access** - Scan QR code to instantly retrieve patient health information
- **Emergency Profile Viewer** - Clean, easy-to-read display of critical medical information during emergencies
- **Rate Limiting** - Protected endpoint to prevent abuse

### Admin Features
- **Admin Dashboard** - System statistics and user management
- **System Monitoring** - Track emergency accesses and system health
- **User Management** - Manage hospital users and permissions

## Technology Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS v4
- **Backend**: Supabase PostgreSQL, Edge Functions
- **Authentication**: Supabase Auth with email confirmation
- **Database**: PostgreSQL with Row Level Security (RLS)
- **QR Codes**: qrcode library for secure token generation
- **UI Components**: shadcn/ui with Radix UI
- **Notifications**: Sonner for toast notifications

## Project Structure

```
app/
├── auth/
│   ├── login/              # User login page
│   ├── signup/             # User registration page
│   ├── signup-success/     # Email confirmation page
│   └── error/              # Auth error page
├── protected/
│   ├── dashboard/          # Patient dashboard
│   ├── health-profile/     # Health profile creation/editing
│   ├── access-logs/        # View access history
│   └── profile/            # Account settings
├── admin/
│   └── dashboard/          # Admin management dashboard
├── emergency/              # Emergency responder access page
├── api/
│   └── emergency/access/   # API endpoint for accessing patient profiles
├── page.tsx                # Home page
└── globals.css             # Global styles and design tokens

components/
├── dashboard.tsx           # Patient dashboard component
├── health-profile-form.tsx # Health profile form
├── qr-code.tsx            # QR code generator component
└── sign-out-button.tsx    # Sign out button

lib/
└── supabase/
    ├── client.ts          # Supabase client for browser
    ├── server.ts          # Supabase client for server
    └── proxy.ts           # Session proxy for middleware

scripts/
└── setup-database.sql     # Database schema and initial setup
```

## Database Schema

### Tables

**user_profiles**
- user_id (UUID, PK)
- full_name (TEXT)
- role (ENUM: patient, doctor, admin)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

**patient_profiles**
- id (UUID, PK)
- user_id (UUID, FK → user_profiles.user_id)
- blood_type (TEXT)
- allergies (TEXT)
- medical_conditions (TEXT)
- medications (TEXT)
- emergency_contact_name (TEXT)
- emergency_contact_phone (TEXT)
- additional_notes (TEXT)
- emergency_token (UUID, unique)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

**access_logs**
- id (UUID, PK)
- patient_id (UUID, FK → patient_profiles.id)
- access_type (ENUM: emergency, scheduled, admin)
- accessed_by_ip (TEXT)
- created_at (TIMESTAMP)

## Getting Started

### Prerequisites
- Node.js 18+
- A Supabase account and project
- Environment variables configured

### Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Installation & Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Set up the database (SQL migrations are in `/scripts`):
   - The database schema will be created via Supabase SQL editor or migration tools

3. Run the development server:
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### For Patients

1. **Create Account**
   - Visit the signup page and create an account
   - Confirm your email address
   - Choose "Patient" as account type

2. **Create Health Profile**
   - After login, navigate to Dashboard
   - Click "Create Health Profile"
   - Fill in blood type, allergies, medications, and emergency contacts
   - Save your profile

3. **Generate QR Code**
   - From the dashboard, click "Show QR Code"
   - This QR code can be printed or displayed for emergency responders
   - The code links to your emergency profile (no authentication needed)

4. **Monitor Access**
   - Go to "Access Logs" to see who accessed your profile
   - Each access is logged with timestamp and IP address

### For Emergency Responders

1. **Access Patient Profile**
   - Scan the patient's QR code
   - This takes you to the emergency profile viewer
   - View critical health information immediately

2. **Profile Information Displayed**
   - Blood type (critical for transfusions)
   - Allergies (prevents medication errors)
   - Medical conditions
   - Current medications
   - Emergency contact information

### For Admins

1. **Access Admin Dashboard**
   - Login with an admin account
   - View system statistics and recent accesses
   - Manage users and permissions

## Security Features

- **Row Level Security (RLS)** - Database policies ensure users can only access their own data
- **Email Confirmation** - Prevents fake accounts during signup
- **Rate Limiting** - Emergency access endpoint limited to 10 requests per minute per IP
- **Emergency Tokens** - Unique, secure tokens for public access without user authentication
- **Access Logging** - All emergency accesses are logged for audit trails
- **Secure QR Codes** - Generated on-the-fly with unique tokens

## API Endpoints

### GET `/api/emergency/access`

Retrieves a patient's emergency health profile.

**Query Parameters:**
- `token` (string, required) - Emergency access token

**Response:**
```json
{
  "patient": {
    "id": "uuid",
    "blood_type": "O+",
    "allergies": "Penicillin",
    "medical_conditions": "Diabetes",
    "medications": "Metformin 500mg",
    "emergency_contact_name": "Jane Doe",
    "emergency_contact_phone": "+1-555-0000",
    "email": "patient@example.com"
  }
}
```

**Error Responses:**
- 400: Missing or invalid token
- 404: Patient profile not found
- 429: Rate limit exceeded
- 500: Server error

## Design System

### Color Palette
- **Primary**: Blue (#4F5FD8) - Primary actions and branding
- **Secondary**: Cyan (#6BA3D6) - Secondary elements
- **Accent**: Orange (#E8A536) - Highlights and warnings
- **Background**: Off-white (#F8F8F8)
- **Foreground**: Dark gray (#1A1A1A)

### Typography
- **Font**: Geist (sans-serif) - Clean, modern typeface
- **Headings**: Bold weights (700-900)
- **Body**: Regular weight (400)

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables in Vercel project settings
4. Deploy with one click

### Post-Deployment

- Update `NEXT_PUBLIC_APP_URL` to your production domain
- Configure Supabase email confirmation redirect URL
- Set up custom domain (optional)

## Troubleshooting

### QR Code Not Displaying
- Ensure qrcode package is installed: `pnpm install qrcode`
- Check browser console for errors
- Verify NEXT_PUBLIC_APP_URL is set correctly

### Email Confirmation Not Working
- Verify Supabase email is configured
- Check spam/junk folder
- Ensure emailRedirectTo URL matches environment setup

### Emergency Access Denied
- Verify emergency token is valid
- Check patient profile exists
- Review access logs for suspicious activity

## Future Enhancements

- SMS notifications for emergency contacts
- Multi-language support
- Print-friendly medical documents
- Integration with hospital systems
- Mobile app
- Two-factor authentication
- Medical imaging storage
- Advance directives and DNR tracking

## License

This project is proprietary. All rights reserved.

## Support

For issues or questions, contact the development team.
