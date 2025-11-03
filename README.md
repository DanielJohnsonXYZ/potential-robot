# Diary Insights Analyzer

An AI-powered diary analysis tool that uses Claude AI to extract meaningful insights from your diary entries.

## Features

- 📝 Clean, intuitive web interface for diary entry input
- 📤 File upload support for batch analysis of multiple entries
- 🔄 Analyze patterns and trends across time
- 🤖 Claude AI integration for intelligent analysis
- 💡 Insights on emotional patterns, themes, and personal growth
- 🎨 Beautiful, responsive design with dark mode support
- ⚡ Fast API responses
- 🔒 Private and secure - runs on your own deployment

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An Anthropic API key ([get one here](https://console.anthropic.com/))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd diary-analyser
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file and add your Anthropic API key:
```bash
ANTHROPIC_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Single Entry Analysis
1. Paste or type your diary entry into the text area
2. Click "Analyze Entries"
3. View AI-generated insights about your entry

### Batch Analysis (Multiple Entries)
1. **Upload a file**: Click the upload area and select a text file containing multiple diary entries
2. **Or paste multiple entries**: Separate entries by dates (e.g., "Jan 1, 2024") or blank lines
3. Click "Analyze Entries"
4. View insights about patterns, trends, and evolution across time

**Tip**: For best results with multiple entries, organize them chronologically and include dates.

## API Endpoints

### POST /api/analyze

Analyzes a diary entry and returns insights.

**Request Body:**
```json
{
  "diaryText": "Your diary entry text here..."
}
```

**Response:**
```json
{
  "insights": "Analysis and insights from Claude AI..."
}
```

**Error Response:**
```json
{
  "error": "Error message"
}
```

## Deployment to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

### Manual Deployment

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com) and sign in

3. Click "New Project" and import your GitHub repository

4. Add environment variable:
   - Key: `ANTHROPIC_API_KEY`
   - Value: Your Anthropic API key

5. Click "Deploy"

Your app will be live at `https://your-project.vercel.app`

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key | Yes |

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Anthropic Claude API
- **Deployment**: Vercel

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
