import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  fallbackAnalyzeMessage,
  fallbackGenerateGuruBrief,
  fallbackGenerateOutreach,
  fallbackParseSow,
  fallbackResolveCheckIn,
} from './src/lib/fallbackAi.ts';
import {
  AnalyzeMessageRequestSchema,
  AnalyzeMessageResponseSchema,
  GenerateOutreachRequestSchema,
  GenerateOutreachResponseSchema,
  GuruBriefRequestSchema,
  GuruBriefResponseSchema,
  ParseSowRequestSchema,
  ParseSowResponseSchema,
  ResolveCheckInRequestSchema,
  ResolveCheckInResponseSchema,
} from './src/lib/schemas.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const RAW_GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || '';
const GEMINI_MODEL = /^gemini-[a-z0-9.-]+$/i.test(RAW_GEMINI_MODEL)
  ? RAW_GEMINI_MODEL
  : 'gemini-2.5-flash';
const API_KEY = process.env.GEMINI_API_KEY?.trim() || '';
const HAS_LIVE_KEY = API_KEY.length > 10 && API_KEY !== 'MY_GEMINI_API_KEY';

const ai = HAS_LIVE_KEY
  ? new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

async function callGeminiJson(
  systemInstruction: string,
  prompt: string,
  schema: Record<string, unknown>,
  timeoutMs = 5000
): Promise<unknown> {
  if (!ai) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const requestPromise = ai.interactions.create({
      model: GEMINI_MODEL,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
    });

    const timeoutPromise = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('Gemini request timed out')), timeoutMs);
    });

    const interaction = await Promise.race([requestPromise, timeoutPromise]);
    const text = interaction.output_text?.trim();
    if (!text) {
      throw new Error('Empty model response');
    }
    return JSON.parse(text);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/status', (_req, res) => {
    res.json({
      aiMode: HAS_LIVE_KEY ? 'live' : 'fallback',
      model: GEMINI_MODEL,
    });
  });

  app.post('/api/analyze-message', async (req, res) => {
    const parsed = AnalyzeMessageRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid message payload', issues: parsed.error.issues });
    }
    const input = parsed.data;

    try {
      const clauseText = input.clauses
        .map(
          (c) =>
            `[id=${c.id}] ${c.section} (p.${c.page}) ${c.title}: "${c.verbatim}" | Excluded: ${c.excludedItems.join(', ') || 'none'}`
        )
        .join('\n');

      const raw = await callGeminiJson(
        'You are Plumb, a strict commercial scope-creep firewall for a creative agency. Compare the incoming client message ONLY against the provided signed SOW clauses. Draft calm, relationship-safe replies that never sound defensive. Never invent clauses.',
        `Client: ${input.clientName} (${input.sowDocument})\nSender: ${input.senderName} via ${input.channel}\nMessage: "${input.body}"\n\nSigned SOW Clauses:\n${clauseText}`,
        {
          type: 'object',
          properties: {
            classification: {
              type: 'string',
              enum: ['OUT_OF_SCOPE', 'IN_SCOPE', 'CLIENT_STALLED'],
            },
            matchedClauseId: { type: 'string' },
            matchedClauseSection: { type: 'string' },
            matchedClausePage: { type: 'integer' },
            matchedClauseQuote: { type: 'string' },
            driftConfidence: { type: 'number' },
            quoteReason: { type: 'string' },
            estimatedHours: { type: 'number' },
            suggestedFee: { type: 'number' },
            draftReply: { type: 'string' },
          },
          required: [
            'classification',
            'matchedClauseId',
            'matchedClauseSection',
            'matchedClausePage',
            'matchedClauseQuote',
            'driftConfidence',
            'quoteReason',
            'estimatedHours',
            'suggestedFee',
            'draftReply',
          ],
        }
      );

      const candidate = { ...(raw as Record<string, unknown>), aiSource: 'live' as const };
      const validated = AnalyzeMessageResponseSchema.safeParse(candidate);
      if (validated.success) {
        return res.json(validated.data);
      }
      return res.json(fallbackAnalyzeMessage(input));
    } catch {
      return res.json(fallbackAnalyzeMessage(input));
    }
  });

  app.post('/api/parse-sow', async (req, res) => {
    const parsed = ParseSowRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid SOW payload', issues: parsed.error.issues });
    }
    const input = parsed.data;

    try {
      const raw = await callGeminiJson(
        'You extract structured commercial clauses, deliverable limits, revision caps, turnaround rules, and exclusions from agency SOW text. Return concise factual clauses.',
        `Client: ${input.clientName}\nDocument: ${input.documentName}\nRaw SOW Text:\n${input.rawText}`,
        {
          type: 'object',
          properties: {
            documentName: { type: 'string' },
            clauses: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  section: { type: 'string' },
                  page: { type: 'integer' },
                  title: { type: 'string' },
                  summary: { type: 'string' },
                  verbatim: { type: 'string' },
                  limitValue: { type: 'string' },
                  excludedItems: { type: 'array', items: { type: 'string' } },
                  keywords: { type: 'array', items: { type: 'string' } },
                },
                required: ['section', 'page', 'title', 'summary', 'verbatim', 'excludedItems', 'keywords'],
              },
            },
          },
          required: ['documentName', 'clauses'],
        }
      );

      const candidate = { ...(raw as Record<string, unknown>), aiSource: 'live' as const };
      const validated = ParseSowResponseSchema.safeParse(candidate);
      if (validated.success) {
        return res.json(validated.data);
      }
      return res.json(fallbackParseSow(input));
    } catch {
      return res.json(fallbackParseSow(input));
    }
  });

  app.post('/api/generate-guru-brief', async (req, res) => {
    const parsed = GuruBriefRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid brief payload', issues: parsed.error.issues });
    }
    const input = parsed.data;

    try {
      const raw = await callGeminiJson(
        'You are Plumb Profit Guru, a blunt fractional-CFO advisor for a 9-person creative agency. Output a crisp 5-bullet morning memo citing exact client names, effective hourly rates, and dollar figures. Allowed targetRoutes: "/", "/firewall", "/supervisor", "/profit", "/growth", "/clients/kestrel-labs", "/clients/verve-health", "/integrations".',
        JSON.stringify(input),
        {
          type: 'object',
          properties: {
            generatedAt: { type: 'string' },
            headline: { type: 'string' },
            bullets: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  severity: { type: 'string', enum: ['critical', 'warning', 'opportunity'] },
                  text: { type: 'string' },
                  metric: { type: 'string' },
                  actionLabel: { type: 'string' },
                  targetRoute: { type: 'string' },
                },
                required: ['severity', 'text', 'targetRoute'],
              },
            },
          },
          required: ['generatedAt', 'headline', 'bullets'],
        }
      );

      const candidate = { ...(raw as Record<string, unknown>), aiSource: 'live' as const };
      const validated = GuruBriefResponseSchema.safeParse(candidate);
      if (validated.success) {
        return res.json(validated.data);
      }
      return res.json(fallbackGenerateGuruBrief(input));
    } catch {
      return res.json(fallbackGenerateGuruBrief(input));
    }
  });

  app.post('/api/resolve-checkin', async (req, res) => {
    const parsed = ResolveCheckInRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid check-in payload', issues: parsed.error.issues });
    }
    const input = parsed.data;

    try {
      const raw = await callGeminiJson(
        'You evaluate an internal agency team member reply to a passive delivery audit check-in. Determine whether the artifact contradiction is Verified (done/updated), Client Stalled (waiting on client assets/copy/legal), or still At Risk.',
        JSON.stringify(input),
        {
          type: 'object',
          properties: {
            nextFlag: {
              type: 'string',
              enum: ['Contradiction', 'At Risk', 'Client Stalled', 'Verified'],
            },
            nextSignal: { type: 'string' },
            resolvedNote: { type: 'string' },
            escalateToClient: { type: 'boolean' },
          },
          required: ['nextFlag', 'nextSignal', 'resolvedNote', 'escalateToClient'],
        }
      );

      const candidate = { ...(raw as Record<string, unknown>), aiSource: 'live' as const };
      const validated = ResolveCheckInResponseSchema.safeParse(candidate);
      if (validated.success) {
        return res.json(validated.data);
      }
      return res.json(fallbackResolveCheckIn(input));
    } catch {
      return res.json(fallbackResolveCheckIn(input));
    }
  });

  app.post('/api/generate-outreach', async (req, res) => {
    const parsed = GenerateOutreachRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid outreach payload', issues: parsed.error.issues });
    }
    const input = parsed.data;

    // Server-side Capacity-Margin Gate enforcement (HTTP 409)
    const rateOk = input.serviceAvgEffectiveRate >= input.minGreenlitRateUsd;
    const utilOk = input.podProjectedUtilization30d <= input.maxPodUtilizationPct;
    if (!rateOk || !utilOk) {
      return res.status(409).json({
        error: `Blocked by Capacity-Margin Gate: $${input.serviceAvgEffectiveRate}/hr vs $${input.minGreenlitRateUsd}/hr floor, ${input.podProjectedUtilization30d}% vs ${input.maxPodUtilizationPct}% utilization cap.`,
      });
    }

    try {
      const raw = await callGeminiJson(
        'Write a crisp, high-signal, non-spammy cold email (under 110 words) for a boutique agency pitching its highest-margin CRO & Email pod. Cite the specific buying signal and benchmark client.',
        JSON.stringify(input),
        {
          type: 'object',
          properties: {
            subject: { type: 'string' },
            body: { type: 'string' },
          },
          required: ['subject', 'body'],
        }
      );

      const candidate = { ...(raw as Record<string, unknown>), aiSource: 'live' as const };
      const validated = GenerateOutreachResponseSchema.safeParse(candidate);
      if (validated.success) {
        return res.json(validated.data);
      }
      return res.json(fallbackGenerateOutreach(input));
    } catch {
      return res.json(fallbackGenerateOutreach(input));
    }
  });

  // Dev: mount Vite middleware; Prod: serve static dist/
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Plumb server listening on http://localhost:${PORT} (AI mode: ${HAS_LIVE_KEY ? 'live' : 'fallback'}, model: ${GEMINI_MODEL})`
    );
  });
}

createApp().catch((err) => {
  console.error('Failed to start Plumb server:', err);
  process.exit(1);
});
