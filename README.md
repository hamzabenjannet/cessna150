# Cessna 150 Flight Simulator

A modular, minimal flight simulator for the Cessna 150, built with **React**, **TypeScript**, **Three.js**, and **Material UI**.

## Features

- **Physics Engine**: Custom-built flight dynamics specifically tuned to Cessna 150 specifications (mass, wing area, 100HP engine). Includes:
  - Lift, Drag, and Thrust calculations.
  - Speed-dependent control effectiveness.
  - Ground collision and rolling friction.
- **3D Graphics**:
  - Simplified Cessna 150 model using Three.js primitives.
  - Procedural 3D World Globe with generated continents and grid lines.
  - Dynamic follow-camera system.
- **User Interface**:
  - **Dashboard**: Real-time instruments for Airspeed (KT), Altitude (FT), Heading, Vertical Speed (FPM), and Pitch.
  - **Flight Controls**: Interactive sliders for Throttle, Elevator, Ailerons, Rudder, Flaps, and Brakes.
  - **Radio Stack**: Functional interface for dialing COM1 and NAV1 frequencies.

## Architecture

This project follows a strict modular design:
- **Single Object Payload**: Every function accepts exactly one argument, which is an object payload. This ensures consistency and makes the codebase easy to evolve.
- **Small Footprint**: Functions are kept small and focused on a single responsibility.
- **Centralized State**: All aircraft and simulation state is managed in a single object structure, defined in `src/types.ts`.

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd cessna150
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open your browser to the URL displayed in the terminal (usually `http://localhost:5173`).

### Building

To create an optimized production build in the `dist` folder:
```bash
npm run build
```

### Previewing the Build

To preview the production build locally:
```bash
npm run preview
```

## Resources

- [Cessna 150 Maintenance Manuals](http://www.aeroelectric.com/Reference_Docs/Cessna/cessna-maintenance-manuals/Cessna_150_1969-1976_MM_D971-3-13.pdf)
- [Three.js Documentation](https://threejs.org/docs/)
- [Material UI Documentation](https://mui.com/material-ui/getting-started/)

## License

MIT
