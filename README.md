# HealthAccess - Emergency Health Information System

A comprehensive web-based healthcare platform that enables patients to securely share critical health information with emergency responders using QR codes. This system provides role-based access for patients, emergency doctors, and administrators.

## Features

### For Patients
- **User Registration & Authentication**: Secure sign-up and login with email/password
- **Health Profile Management**: Create and maintain comprehensive health profiles including:
  - Blood type and allergies
  - Medical conditions and current medications
  - Emergency contact information
  - Primary doctor and hospital preferences
- **QR Code Generation**: Generate unique QR codes that link to emergency profiles
- **Access Logs**: Monitor who has accessed your emergency health profile
- **Token Management**: Regenerate access tokens to revoke previous access

### For Emergency Doctors
- **QR Code Scanning**: Quickly access patient profiles by scanning QR codes
- **Manual Code Entry**: Enter health access codes to retrieve patient information
- **Critical Health Data**: View blood type, allergies, medications, medical conditions, and emergency contacts
- **Print Functionality**: Print patient information for medical records

### For Administrators
- **User Management**: View and manage all system users (patients, doctors, admins)
- **System Monitoring**: Monitor system health and activity
- **Analytics**: Track user statistics and access patterns
- **Settings Management**: Configure system-wide features

## Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Backend**: Next.js API routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **QR Code Generation**: qrcode library
- **Deployment**: Vercel

## Project Structure

```
app/
├── page.tsx                    # Landing page
├── layout.tsx                  # Root layout
├── auth/
│   ├── login/                  # Login page
│   ├── signup/                 # Registration page
│   └── verify-email/           # Email verification
├── dashboard/                  # Patient dashboard
├── patient/
│   ├── health-profile/         # Create/edit health profile
│   ├── qr-code/                # QR code generation and download
│   └── access-logs/            # View access history
├── doctor/
│   ├── page.tsx                # Doctor dashboard
│   └── access-by-code/         # Manual access code entry
├── emergency/
│   └── access/[token]/         # Emergency access page (public)
├── admin/                      # Admin dashboard
├── api/
│   └── health/                 # Health check endpoint
└── middleware.ts               # Route protection and authentication

lib/
├── supabase-client.ts          # Client-side Supabase client
└── supabase-server.ts          # Server-side Supabase client

components/
├── ui/                         # shadcn/ui components
└── navbar.tsx                  # Navigation component

scripts/
└── setup-database.sql          # Database schema setup
```

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm/pnpm
- Supabase account and project
- Environment variables set up

### Environment Variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Installation Steps

1. **Clone and install dependencies**:
```bash
pnpm install
```

2. **Set up the database**:
   - Run the SQL migration script in Supabase SQL editor:
   - Copy content from `/scripts/setup-database.sql`

3. **Start development server**:
```bash
pnpm dev
```

4. **Access the application**:
   - Open http://localhost:3000 in your browser

## Database Schema

### Tables

#### user_profiles
- `id` (UUID) - User ID from Supabase Auth
- `email` (string) - User email
- `full_name` (string) - Full name
- `user_type` (enum) - 'patient', 'doctor', or 'admin'
- `created_at` (timestamp)
- `updated_at` (timestamp)

#### patient_profiles
- `id` (UUID) - Primary key
- `user_id` (UUID) - Foreign key to user_profiles
- `blood_type` (string) - Patient blood type
- `allergies` (text) - Known allergies
- `medical_conditions` (text) - Current medical conditions
- `current_medications` (text) - Current medications
- `emergency_contact_name` (string)
- `emergency_contact_phone` (string)
- `emergency_contact_relationship` (string)
- `doctor_name` (string) - Primary doctor
- `doctor_phone` (string)
- `hospital_preference` (string)
- `emergency_access_token` (string) - Unique access token
- `created_at` (timestamp)
- `updated_at` (timestamp)

#### access_logs
- `id` (UUID) - Primary key
- `patient_id` (UUID) - Patient whose profile was accessed
- `accessed_at` (timestamp) - When access occurred
- `access_method` (enum) - 'qr_scan' or 'direct_link'
- `created_at` (timestamp)

## User Roles & Permissions

### Patient
- Can create and manage their health profile
- Can generate and regenerate QR codes
- Can view access logs to their profile
- Cannot access other users' profiles

### Doctor
- Can access patient profiles via QR code or access code
- Cannot modify patient data
- Access is logged for audit trail
- Cannot create health profiles

### Admin
- Can view all users and their types
- Can view system statistics and health
- Can configure system settings
- Can monitor access logs
- Cannot access individual patient profiles without authorization

## Key Features Explained

### QR Code System
Each patient gets a unique QR code containing their emergency access token. The token is stored in the database and links to their health profile. Emergency responders can:
1. Scan the QR code with their phone camera
2. Follow the link to the emergency access page
3. View the patient's critical health information
4. Print the information if needed

### Access Logging
Every access to a patient's emergency profile is logged with:
- Timestamp
- Access method (QR scan or direct link)
- Patient ID

Patients can review these logs anytime from their dashboard.

### Security Features
- Row-level security policies on database tables
- Rate limiting on emergency access endpoints
- Token-based access control
- All sensitive data requires authentication
- Access logging for audit trails
- Secure password hashing via Supabase Auth

## Development

### Running the Application
```bash
pnpm dev
```

### Building for Production
```bash
pnpm build
pnpm start
```

### Running Tests
```bash
pnpm test
```

## Deployment

The application is ready to deploy on Vercel:

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

## API Endpoints

### Health Check
- `GET /api/health` - Returns API status

### Emergency Access (Public)
- `GET /emergency/access/[token]` - Access patient profile by token

## Future Enhancements

- [ ] Mobile app for iOS/Android
- [ ] Biometric authentication
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Integration with hospital systems
- [ ] Voice-activated profile access
- [ ] SMS notifications for access
- [ ] Real-time emergency alerts

## License

Proprietary - HealthAccess

## Support

For support, contact the development team or open an issue on GitHub.

## Contributing

This is a proprietary project. Please contact the maintainers for contribution guidelines.
