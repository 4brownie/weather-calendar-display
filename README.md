# Weather Station and Calendar Application

:warning:
**This application is still a work in progress** :warning:

Welcome to the **Weather Station and Calendar**, an open-source React TypeScript application designed to provide real-time weather updates and calendar functionality.

I wanted to design this project to be built and ran on a Raspberry Pi with a 27" portrait display, offering a visually engaging interface with dynamic weather animations and day/night transitions. It combines modern web technologies with a user-friendly design, making it a great tool for personal or community use.

## Features

- **Real-Time Weather Display**:

  - Fetches weather data using APIs (e.g., Open-Meteo) to display current conditions, sunrise/sunset times, and more.
  - Dynamic weather icons (e.g., `snowy.svg`) and animations for rain and snow, with varying intensities based on weather codes.
  - Sun and moon animations that move across the screen, reflecting real-time day/night cycles with phase effects for the moon.
  - Gradient backgrounds that transition between day and night, ensuring text visibility with W3C luminance standards.

- **Calendar Integration**:

  - Displays upcoming events and schedules in a clean, user-friendly layout.
  - (Add specific calendar features here, e.g., event creation, reminders, or syncing with external calendars, if implemented.)

- **Responsive Design**:

  - Optimized for a 27" portrait display on a Raspberry Pi, with a flexible layout for weather and calendar components.
  - Uses SCSS modules for styling, including dynamic backgrounds (e.g., forest, clouds, stars) and smooth transitions.

- **Technical Highlights**:
  - Built with **React** and **TypeScript** for type-safe, maintainable code.
  - Leverages **TanStack React Query** for efficient API data fetching with a 15-minute refetch interval.
  - Canvas-based animations for weather effects like rain and snow, with transparent backgrounds to integrate with the UI.
  - Modular architecture with utilities like `weatherUtils.ts` and components like `Weather.tsx`, `SunMoon.tsx`, and `Moon.tsx`.

## Open Source Project

This project is **open source** under the [MIT License](#license), welcoming contributions from developers worldwide. Whether you're interested in enhancing the UI, adding new weather APIs, improving animations, or integrating additional calendar features, your contributions are valued! Check out our [Contributing Guidelines](#contributing) to get started.

Our goal is to create a customizable, community-driven weather and calendar solution that can be adapted for various displays and environments. Join us in making this project even better!

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Raspberry Pi with a 27" portrait display (optional for local setup)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/4brownie/weather-station.git
cd weather-station
```

2. Install dependencies

```bash
npm install
```

3. Set up environment variables:

   - Create a .env file in the root directory.
   - Add your weather API key (e.g., for Open-Meteo or other services):plaintext

   ```bash
   REACT_APP_WEATHER_API_KEY=your_api_key
   ```

4. Run the application:bash

   ```bash
   npm start
   ```

5. Open http://localhost:3000 in your browser to view the app.

### Configuration

- Weather API: Update weatherService.ts with your preferred API endpoints for weather, sunrise/sunset, or other data.
- Display: Adjust Weather.module.scss for different screen sizes or orientations.
- Animations: Customize sun/moon paths or rain/snow effects in SunMoon.tsx or canvas components.

### Contributing

We welcome contributions to make this project even better! To contribute:

1. Fork the repository.
2. Create a new branch (git checkout -b feature/your-feature).
3. Make your changes and commit (git commit -m "Add your feature").
4. Push to your fork (git push origin feature/your-feature).
5. Open a pull request with a clear description of your changes.

Please read our [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines and code of conduct.

## Pull Request Process

- Direct pushes to the `main` branch are disabled. All changes must be submitted via pull requests.
- Create a new branch for your changes (e.g., `feature/your-feature` or `fix/bug`).
- Submit a PR to the `main` branch with a clear description of your changes.
- PRs require at least one approval and passing status checks (if configured) before merging.

### License

This project is licensed under the MIT License (LICENSE), allowing you to use, modify, and distribute the code freely. See the LICENSE file for details.

### Acknowledgements

- Built with React, TypeScript, and TanStack React Query.
- Weather data sourced from Open-Meteo or similar APIs.
- Inspired by the community’s passion for open-source weather and calendar solutions.

### Contact

For questions, suggestions, or feedback, open an issue on GitHub or reach out to the project maintainer at [your-email@example.com (mailto:your-email@example.com)].

Happy coding, and enjoy the weather!
