import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt } = body;

    const userPrompt = prompt || 'Futuristic quantum server matrix architecture with glowing cyan optical circuits and holographic HUD elements';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // SVG Procedural Blueprint Placeholder if API key is not configured
      const svgGraphic = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340" style="background:%23080e1e;">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="%2300f0ff" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="%237000ff" stop-opacity="0.8"/>
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="%23030712"/>
        <g stroke="%2300f0ff" stroke-width="1" opacity="0.3">
          <line x1="50" y1="50" x2="550" y2="50"/>
          <line x1="50" y1="120" x2="550" y2="120"/>
          <line x1="50" y1="190" x2="550" y2="190"/>
          <line x1="50" y1="260" x2="550" y2="260"/>
          <line x1="120" y1="30" x2="120" y2="300"/>
          <line x1="300" y1="30" x2="300" y2="300"/>
          <line x1="480" y1="30" x2="480" y2="300"/>
        </g>
        <circle cx="300" cy="170" r="60" fill="none" stroke="%2300ffaa" stroke-width="2" stroke-dasharray="6,4"/>
        <circle cx="300" cy="170" r="30" fill="%2300f0ff" fill-opacity="0.2" stroke="%2300f0ff" stroke-width="2"/>
        <rect x="250" y="150" width="100" height="40" rx="4" fill="%23080e1e" stroke="%23ff0055" stroke-width="1.5"/>
        <text x="300" y="175" fill="%23ffffff" font-family="monospace" font-size="12" text-anchor="middle" font-weight="bold">CORE::NODE</text>
        <text x="300" y="270" fill="%2300f0ff" font-family="monospace" font-size="11" text-anchor="middle">GENESIS NEURAL BLUEPRINT // SYNTHESIZED</text>
        <text x="300" y="290" fill="%2364748b" font-family="monospace" font-size="9" text-anchor="middle">[TOPOLOGY: DISTRIBUTED QUANTUM INFERENCE CLUSTER]</text>
      </svg>`;

      return NextResponse.json({
        imageUrl: svgGraphic,
        source: 'procedural-fallback',
        message: 'Procedural blueprint synthesized. To use Imagen 4.0 live generation, configure GEMINI_API_KEY in .env.local',
      });
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`;

    const payload = {
      instances: [{ prompt: userPrompt }],
      parameters: { sampleCount: 1, aspectRatio: '16:9' },
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json({ error: `Imagen API error: ${response.status} - ${errText}` }, { status: response.status });
    }

    const data = await response.json();
    const base64 = data.predictions?.[0]?.bytesBase64Encoded;

    if (!base64) {
      return NextResponse.json({ error: 'No image data returned from Imagen model' }, { status: 500 });
    }

    return NextResponse.json({
      imageUrl: `data:image/png;base64,${base64}`,
      source: 'imagen-4.0',
    });
  } catch (error) {
    console.error('Imagen Route Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal Server Error' },
      { status: 500 }
    );
  }
}
