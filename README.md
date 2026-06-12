# 🗺️ MapLeads Generator

Generate business leads from any location worldwide using Google Maps data.

## Features

- 🌍 Search businesses anywhere in the world
- 🤖 AI-powered query parsing (supports multiple languages)
- 📊 Export leads to CSV
- 📱 Mobile responsive design
- ⚡ Fast and efficient

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: N8N Workflow Automation
- **AI**: Google Gemini 2.5 Flash
- **Data**: Google Places API

## Setup

### Prerequisites

- Node.js 16+
- N8N account (deployed workflow)

### Installation

```bash
npm install
npm run dev
```

### Environment Variables

Update the webhook URL in `src/App.jsx`:

```javascript
const N8N_WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL'
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repo to Vercel
3. Deploy automatically

### Build

```bash
npm run build
```

## Usage

1. Enter a search query (e.g., "restaurants in Lahore")
2. Click "Generate Leads"
3. Wait 30-60 seconds
4. CSV file downloads automatically

## Examples

- `restaurants in Lahore`
- `hotels in Dubai`
- `all businesses in B-17 Islamabad`
- `gyms in Karachi`

## License

MIT
