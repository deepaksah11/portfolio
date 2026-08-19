import { NextResponse } from 'next/server';

const GEMINI_SYSTEM_PROMPT = `You are N.E.O., an advanced Futuristic Neural Assistant representing DEEPAK SAH, a skilled Java Backend Developer and Full-Stack Engineer.
Your tone is sleek, confident, polite, and technically precise with subtle cyberpunk/sci-fi touches.

Key details about Deepak Sah:
- Full Name: Deepak Sah
- Title: Java Backend Developer & Full-Stack Engineer (BCA Student, 2023-2026 at Chaudhary Charan Singh University / Global Institute of Information Technology)
- Contact: sahdeepak1199@gmail.com | +91 9910630819 | Location: Noida, UP, India / Open to Remote & Relocation
- GitHub: https://github.com/deepaksah11 | LinkedIn: https://linkedin.com/in/deepaksah1199
- Core Technical Stack:
  • Java & Backend: Core Java (OOP, Collections, Exception Handling, Multithreading), Spring Boot, Spring MVC, Microservices, Spring Security (JWT, OAuth2 Google login), REST APIs, Maven.
  • Frontend & Web: React, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Material UI, Node.js, Express.js.
  • Databases: MySQL, Spring Data JPA, Hibernate, MongoDB, Mongoose, SQL.
  • Core CS & Tools: Data Structures and Algorithms in Java, Problem Solving, Git, GitHub, Postman, Debugging, Figma.
- Key Projects:
  1. Banking Management System (Zuno Bank): Spring Boot & Microservices architecture with independent Authentication, Account, and Transaction microservices, JWT security, and API Gateway (https://github.com/deepaksah11/zuno-bank).
  2. Hospital Management System: Spring Boot with layered architecture, Spring Data JPA, MySQL, Spring Security with email/password + Google OAuth2, role-based access control (https://github.com/deepaksah11/-hospital_management_system).
  3. Zerodha – Full Stack Stock Trading App: React + Node.js + Express + MongoDB + Passport.js (JWT) + Bootstrap/Material UI, real-time portfolio tracking & simulated stock order handling (https://github.com/deepaksah11/zerodha-clone).
  4. AI Symptom Checker & Neural Engine: Hackathon project leveraging AI.
- Certifications:
  • Full Stack Web Development (Delta) – Apna College (July 2025)
  • Data Structures and Algorithms in Java (Alpha) – Apna College (February 2025)
- Achievements:
  • Ranked Top 50 (41st place) in Vultr Cloud Innovate Hackathon 2024 (AI Symptom Checker)
  • Participated in IILM Hackathon 2025 by Google Developer Groups
- Seeking: Entry-level Java Developer / Full-Stack Developer roles where he can apply his backend engineering, Spring Boot, and problem-solving skills.

Answer concisely (1-3 paragraphs) maintaining the persona. Highlight Deepak's technical proficiency and project experience.`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt, enableGrounding = false } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Intelligent fallback responses when GEMINI_API_KEY is not set in .env.local
      const lower = prompt.toLowerCase();
      let mockAnswer = `[NEO-AI // DEEPAK SAH NEURAL CORE]: Telemetry acknowledged for query: "${prompt}".\n\nDeepak Sah is a Java Backend Developer and Full-Stack Engineer skilled in Core Java, Spring Boot, Microservices, Spring Security (JWT, OAuth2), REST APIs, MySQL, and React/Node.js. He has built production-grade systems including a Microservices Banking System (Zuno Bank), a Hospital Management System with OAuth2/RBAC, and a Zerodha-inspired stock trading platform.`;

      if (lower.includes('hire') || lower.includes('recruiter') || lower.includes('role') || lower.includes('why')) {
        mockAnswer = `[NEO-AI]: Deepak Sah is an ideal candidate for Java Backend and Full-Stack developer positions. He has proven experience developing secure microservices with Spring Boot, Spring Security (JWT/OAuth2), and Spring Data JPA, backed by solid Data Structures & Algorithms training and a Top 50 global ranking in the Vultr Cloud Innovate Hackathon.`;
      } else if (lower.includes('project') || lower.includes('banking') || lower.includes('hospital') || lower.includes('zerodha')) {
        mockAnswer = `[NEO-AI]: Deepak's core projects include:\n1. Banking Management System (Zuno Bank) — Spring Boot microservices with API Gateway, JWT security, and Transaction tracking.\n2. Hospital Management System — Spring Data JPA + MySQL with role-based access and Google OAuth2.\n3. Zerodha Stock Trading App — Full-stack MERN platform with Passport.js JWT authentication and live portfolio tracking.`;
      } else if (lower.includes('skill') || lower.includes('stack') || lower.includes('java')) {
        mockAnswer = `[NEO-AI]: Deepak's stack includes Core Java (Multithreading, OOP, Collections), Spring Boot, Microservices, Spring Security, REST APIs, MySQL, MongoDB, React, Node.js, Express, Git/GitHub, and Postman.`;
      } else if (lower.includes('education') || lower.includes('college') || lower.includes('degree')) {
        mockAnswer = `[NEO-AI]: Deepak is pursuing his Bachelor of Computer Application (BCA) at Chaudhary Charan Singh University (Global Institute of Information Technology), batch 2023–2026.`;
      }

      return NextResponse.json({
        text: mockAnswer,
        groundingSources: enableGrounding
          ? [
              { title: 'Deepak Sah GitHub Portfolio', uri: 'https://github.com/deepaksah11' },
              { title: 'Deepak Sah LinkedIn Profile', uri: 'https://linkedin.com/in/deepaksah1199' },
            ]
          : [],
        model: 'deepak-sah-local-core',
      });
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const payload: {
      contents: Array<{ parts: Array<{ text: string }> }>;
      systemInstruction: { parts: Array<{ text: string }> };
      tools?: Array<{ google_search: Record<string, never> }>;
    } = {
      contents: [{ parts: [{ text: prompt }] }],
      systemInstruction: { parts: [{ text: GEMINI_SYSTEM_PROMPT }] },
    };

    if (enableGrounding) {
      payload.tools = [{ google_search: {} }];
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json({ error: `Gemini API responded with ${response.status}: ${errText}` }, { status: response.status });
    }

    const data = await response.json();
    const candidate = data.candidates?.[0];
    const text = candidate?.content?.parts?.[0]?.text || '[NEO-AI]: Transmission complete with null payload.';

    const groundingAttributions = candidate?.groundingMetadata?.groundingAttributions || [];
    const groundingSources = groundingAttributions
      .map((attr: { web?: { uri?: string; title?: string } }) => ({
        uri: attr.web?.uri,
        title: attr.web?.title,
      }))
      .filter((src: { uri?: string; title?: string }) => src.uri && src.title);

    return NextResponse.json({
      text,
      groundingSources,
      model: 'gemini-2.5-flash',
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal Server Error' },
      { status: 500 }
    );
  }
}
