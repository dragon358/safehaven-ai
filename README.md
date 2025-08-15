# SafeHaven AI Marketing Suite

A comprehensive self-hosted marketing suite with multi-channel messaging, automation, CRM, and analytics capabilities.

## Features

### Multi-Channel Messaging System
- WhatsApp-like messaging (stealth delivery, non-API)
- Telegram integration
- SMS delivery
- Email campaigns
- Instagram DMs (optional)
- Custom sender ID with multiple number profiles
- Contact management with tags, notes, and opt-in status

### Broadcast & Automation
- Segment-based mass messaging
- Drip campaigns and scheduling
- Auto-responders and smart sequences
- Trigger-based flows

### Sales & Lead Funnel Tools
- Click-to-chat generator (links and QR codes)
- Landing page builder for WhatsApp opt-in campaigns
- AI-powered chatbot for lead qualification

### Team Inbox and CRM Integration
- Multi-agent shared inbox
- Conversation assignment with notes and priority tags
- Built-in lightweight CRM
- Export to Google Sheets / Excel
- Third-party CRM integrations (webhooks, Zapier)

### Campaign Tracking & Analytics
- Open rate, response rate, and link click tracking
- Daily reports and growth metrics
- UTM link builder and auto tracking

### Catalogue + Payment Flow
- Product catalogue management
- In-chat product sending
- Order collection via chat
- Payment gateway integrations (Stripe, Razorpay, PayPal)

### User Safety & Platform Safeguards
- Stealth message sending to avoid bans
- Device/number rotation
- Scheduled sending rate
- Keyword filtering
- Reply-to-send ratio monitoring
- QR onboarding and SIM-based registration
- Full backup/export functionality

## Tech Stack

- **Frontend**: React with Material UI
- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Deployment**: Docker

## Getting Started

### Prerequisites
- Node.js (v14+)
- Docker and Docker Compose
- PostgreSQL (if not using Docker)

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/safehaven-ai.git
cd safehaven-ai
```

2. Install dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Set up environment variables
```bash
# Copy example env files
cp .env.example .env
```

4. Start the application with Docker
```bash
docker-compose up
```

5. Access the application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## Development

### Running in development mode
```bash
# Start backend in dev mode
cd backend
npm run dev

# Start frontend in dev mode
cd frontend
npm start
```

## Deployment

### Self-hosting
1. Configure your production environment variables in `.env`
2. Build and start the Docker containers
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

