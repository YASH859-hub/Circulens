
# Circular Chem Lab Demo

**AI Waste-Stream Matchmaker prototype for closed-loop sustainable chemistry**

An intelligent platform that leverages AI to analyze chemical waste streams and identify sustainable matching opportunities for circular chemistry applications. This demo showcases how advanced analytics and AI can transform waste into valuable resources in chemical manufacturing.

## Overview

The Circular Chem Lab Demo is a modern web application designed to:
- Analyze chemical waste streams using AI-powered analysis
- Match waste streams with potential reuse opportunities
- Visualize chemical pathways and reactions
- Generate impact assessments for circular chemistry initiatives
- Provide knowledge graphs of chemical relationships
- Deliver field evidence and fidelity metrics

## Features

- **AI-Powered Analysis**: Leverages Google Gemini API for intelligent waste-stream analysis
- **Voice Interaction**: Built-in voice interface for hands-free operation
- **Visual Analytics**: Interactive charts and visualizations powered by Recharts
- **Knowledge Graph**: Network visualization of chemical relationships
- **Multiple Analysis Views**: Overview, Matches, Pathways, SOP, Field Evidence, Impact, and Fidelity assessments
- **Responsive Design**: Modern UI built with React and Tailwind CSS
- **Real-time Updates**: Dynamic data updates with smooth animations

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, Motion animations
- **Charts & Visualizations**: Recharts
- **Backend**: Node.js, Express
- **AI Integration**: Google Generative AI SDK
- **Voice**: Twilio
- **Icons**: Lucide React
- **Build Tools**: Vite, ESBuild, TSX

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Google Gemini API Key** (for AI features)

## Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd circular-chem-lab-demo
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

## Usage

### Development

Start the development server with hot module reloading:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

### Production Build

Build the project for production:

```bash
npm run build
```

This will create optimized bundles in the `dist/` directory.

### Start Production Server

```bash
npm start
```

Runs the built application from the production build.

### Preview Production Build

Preview the production build locally before deployment:

```bash
npm run preview
```

### Type Checking

Run TypeScript type checking without building:

```bash
npm run lint
```

### Clean Build Artifacts

Remove build artifacts and temporary files:

```bash
npm run clean
```

## Project Structure

```
circular-chem-lab-demo/
├── src/
│   ├── components/
│   │   ├── app/
│   │   │   └── AppLayout.tsx         # Main application layout
│   │   ├── ui/
│   │   │   └── VoiceInteraction.tsx  # Voice interface component
│   │   ├── AnalysisWorkspace.tsx     # Analysis workspace
│   │   └── CirculensInterface.tsx    # Main interface
│   ├── pages/
│   │   └── app/
│   │       ├── NewAnalysis.tsx       # Create new analysis
│   │       ├── Overview.tsx          # Analysis overview
│   │       ├── Matches.tsx           # Waste stream matches
│   │       ├── Pathways.tsx          # Chemical pathways
│   │       ├── KnowledgeGraph.tsx    # Knowledge graph visualization
│   │       ├── SOP.tsx               # Standard operating procedures
│   │       ├── FieldEvidence.tsx     # Field evidence data
│   │       ├── Fidelity.tsx          # Fidelity metrics
│   │       └── Impact.tsx            # Impact assessment
│   ├── data/
│   │   └── mockData.ts               # Mock data for development
│   ├── hooks/
│   │   └── useMousePosition.ts       # Custom mouse tracking hook
│   ├── lib/
│   │   └── utils.ts                  # Utility functions
│   ├── styles/
│   │   ├── fonts.css                 # Font definitions
│   │   └── theme.css                 # Theme styling
│   ├── App.tsx                       # Main app component
│   ├── main.tsx                      # Application entry point
│   └── index.css                     # Global styles
├── server.ts                         # Express server configuration
├── vite.config.ts                    # Vite configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Project dependencies
├── metadata.json                     # Project metadata
├── index.html                        # HTML entry point
└── README.md                         # This file
```

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key for AI features | Yes |

## Key Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (includes server bundling) |
| `npm start` | Run production server |
| `npm run preview` | Preview production build locally |
| `npm run clean` | Remove build artifacts |
| `npm run lint` | Run TypeScript type checking |

## Development

The application uses:
- **Vite** for fast development and optimized production builds
- **React Router** for client-side routing
- **Tailwind CSS** for styling
- **Express** for server-side functionality

### Creating a New Analysis

1. Navigate to the "New Analysis" page
2. Input waste stream details
3. Use voice interaction or text-based input for analysis
4. View results across multiple visualization tabs

### Viewing Analysis Results

Results are presented across multiple views:
- **Overview**: High-level summary
- **Matches**: Potential waste stream matches
- **Pathways**: Chemical reaction pathways
- **Knowledge Graph**: Relationship visualization
- **SOP**: Standard operating procedures
- **Field Evidence**: Supporting data
- **Fidelity**: Confidence metrics
- **Impact**: Environmental and economic impact

## Contributing

To contribute to this project:
1. Create a feature branch (`git checkout -b feature/your-feature`)
2. Commit your changes (`git commit -m 'Add some feature'`)
3. Push to the branch (`git push origin feature/your-feature`)
4. Open a Pull Request

## License

This project is provided as-is for demonstration purposes.

## Support

For issues or questions, please open an issue in the repository or contact the development team.

---

**Note**: This is a demo/prototype application. For production use, ensure proper security measures, API rate limiting, and error handling.
