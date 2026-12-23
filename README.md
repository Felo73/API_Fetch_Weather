# API_Fetch_Weather

Foundational Node.js CLI training exercise demonstrating asynchronous REST API chaining by resolving a country's capital and coordinates via the REST Countries API and querying real-time metric weather via the OpenWeatherMap API.

- **Repository:** [Felobater-Dawoud/API_Fetch_Weather](https://github.com/Felobater-Dawoud/API_Fetch_Weather)

### Technology Stack

| Layer | Technologies | Role |
| --- | --- | --- |
| Runtime | Node.js 18+ (CommonJS, native `fetch`) | Asynchronous HTTP execution, environment-variable configuration, CLI runtime |
| CLI I/O | Node.js built-in `readline` module | Interactive terminal prompt and clean stream teardown |
| External APIs | REST Countries API v3.1, OpenWeatherMap Current Weather API v2.5 | Sequential country-to-capital resolution and metric temperature lookup |
| Configuration & Hygiene | `.env.example`, `process.env.OPENWEATHER_API_KEY`, `.gitignore` | Environment-driven API key injection preventing hardcoded secrets |

---

## 1. Overview & Learning Scope

This repository is a foundational **training and learning exercise** built while practicing asynchronous JavaScript (`async`/`await`), sequential REST API consumption, HTTP error handling, and interactive terminal I/O in Node.js.

Rather than querying a single endpoint, the script chains two independent public APIs where the JSON response from the first service feeds the query parameters of the second.

---

## 2. How It Works

1. **API Key Validation:** On startup, `app.js` reads `process.env.OPENWEATHER_API_KEY`. If missing, it prints an error message and exits with status code `1` before opening stdin.
2. **Country Lookup (`REST Countries v3.1`):** Prompts the user for a country name via `readline` and sends a GET request to `https://restcountries.com/v3.1/name/<country>`.
3. **Capital & Coordinate Extraction:** Extracts the primary `capital[0]` city and `[lat, lon]` coordinates from the first matching country record, throwing an error if no capital is available.
4. **Weather Query (`OpenWeatherMap v2.5`):** Requests `https://api.openweathermap.org/data/2.5/weather?q=<capital>&appid=<OPENWEATHER_API_KEY>&units=metric` and parses `main.temp`.
5. **CLI Output & Cleanup:** Prints the country, capital city, Celsius temperature, latitude, and longitude to stdout, handling any network or HTTP status failures cleanly inside `try / catch / finally` before closing the `readline` interface.

---

## 3. Repository Structure

```text
API_Fetch_Weather/
├── app.js                            # CLI entry point chaining REST Countries & OpenWeatherMap
├── package.json                      # Package metadata and manifest
├── package-lock.json                 # Locked dependency tree
├── .env.example                      # Template for OPENWEATHER_API_KEY
├── .gitignore                        # Excludes .env, node_modules/, and local OS/editor files
└── README.md                         # Project documentation
```

---

## 4. Local Setup & Usage

### Prerequisites

- Node.js `>= 18` (Node.js `>= 20.6` recommended for built-in `--env-file` support)
- A personal API key from [OpenWeatherMap](https://openweathermap.org/api)

### Configure Your API Key and Run

```bash
git clone https://github.com/Felobater-Dawoud/API_Fetch_Weather.git
cd API_Fetch_Weather
```

#### Option A: Using `.env` with Node.js `>= 20.6`

```bash
cp .env.example .env
# Edit .env and set OPENWEATHER_API_KEY=<your_api_key>

node --env-file=.env app.js
```

#### Option B: Passing the Environment Variable Directly

**Windows PowerShell:**

```powershell
$env:OPENWEATHER_API_KEY = "your_openweathermap_api_key_here"
node app.js
```

**macOS / Linux (bash / zsh):**

```bash
OPENWEATHER_API_KEY="your_openweathermap_api_key_here" node app.js
```

### Example Output

```text
Enter the name of a country: Egypt

Weather info for Egypt (Capital: Cairo):
Temperature: 24.5°C
Latitude: 27
Longitude: 30
```

---

## Security Note

Never commit your personal `.env` file or hardcode API keys into `app.js`. `.env` is excluded via `.gitignore`.
