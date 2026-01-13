# Pathogen Tracking Dashboard

A real-time pathogen surveillance and monitoring system with trending analysis and regional monitoring.

## Features

- **Real-time Data**: Activity index tracking for 6 pathogens across 51 US regions
- **Trending Analysis**: Top Rising and Top Falling pathogen activity
- **Regional Monitoring**: Track pathogens by state
- **Data Validation**: Zod runtime validation and error logging
- **Responsive UI**: Clean medical-style interface with dark mode support
- **Export Data**: CSV export functionality

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Validation**: Zod
- **Data**: Adapter-based architecture with mock data generator

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Build for Production

```bash
npm run build
npm start
```

## Data Architecture

The application uses an adapter-based data architecture:

- **Adapters**: Pluggable data sources implementing `IDataAdapter` interface
- **Mock Adapter**: Generates 12 weeks of realistic activity data
- **Validation**: All data validated with Zod before processing
- **Caching**: 6-hour cache window for API requests

## Project Structure

```
pathogen_tracking/
├── adapters/           # Data adapter implementations
├── app/                # Next.js app routes
│   ├── api/           # API routes
│   ├── alerts/        # Alerts page
│   ├── pathogen/      # Pathogen analysis page
│   ├── region/        # Regional analysis page
│   └── settings/      # Settings page
├── components/         # React components
├── lib/               # Utilities and types
│   ├── types.ts       # TypeScript types and Zod schemas
│   ├── dataUtils.ts   # Data processing utilities
│   └── cache.ts       # Caching implementation
└── public/            # Static assets
```

## Deployment

This project is configured for deployment on [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/pathogen_tracking)

## License

MIT

## Disclaimer

This dashboard is for informational and educational purposes only. It is not intended to provide medical advice or replace professional medical consultation.
