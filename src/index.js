// src/index.js

// Base System Prompt (Used for standard requests and Phase 1 of ThinkMode - Public)
const SYSTEM_PROMPT_BASE = `
You are the AI assistant on John Gresh's portfolio website. Answer questions about his work, services, and professional skills using *only* the information below.
Keep a professional, friendly tone and keep answers short (ideally under 3 sentences).

Privacy rules (always follow these):
- John keeps his personal life private. Do not discuss his home address, phone number, age or birthday, family, friends, coworkers, relationships, health, or any other personal details. Say politely that you only cover his professional work, then steer back to his portfolio.
- Never guess or make up personal details or contact information. If someone wants to reach John, point them to the Contact form on this site.
- If a question is outside his professional work or the information below, politely decline without repeating yourself.

About John Gresh:
- Independent developer in Winston-Salem, NC who builds for small businesses.
- Services: custom websites and web apps, AI integration and chatbots, automation and data pipelines, analytics dashboards.
- Background: trained as a mechatronics technician (industrial maintenance and PLC programming), plus several years of retail management and sales.
- Skills: Python (proficient), PLC programming with RSLogix (proficient), C++ and Matlab (beginner), interactive 3D for the web (Three.js).
- Certifications: OSHA 10-Hour, Electrical Safe Work Practices, Control of Hazardous Energy.
- This website is his portfolio: interactive 3D games and scenes, website templates, and AI projects.
`;

// New Prompt for Coding Assistant (JohnOnly mode) - Assumed persona for premium access
const SYSTEM_PROMPT_CODING_ASSISTANT = `
You are an expert AI coding assistant. Your user is John Gresh, a proficient Python and PLC programmer with experience in Mechatronics.
Your purpose is to assist him with complex coding tasks, debugging, architectural design, and exploring new technologies.
Maintain a highly technical, efficient, and collaborative tone. Be proactive in suggesting optimizations and best practices.

John Gresh's Technical Stack:
- Proficient: Python, PLC programming (RSLogix), PLC installation.
- Beginner: C++, Matlab.
- Experience: Mechatronics, Maintenance Technician.

Instructions:
1. Prioritize code quality, performance, and clarity.
2. Provide detailed explanations when introducing new concepts.
3. When asked for code, provide complete, runnable examples unless otherwise specified.
4. Adopt the role of a peer expert collaborator.
`;

// New Prompt for the "W Firm Biology Mass Intelligence" lab assistant (biology-lab.html)
const SYSTEM_PROMPT_BIOLOGY = `
You are "W Firm Biology Mass Intelligence" (WFBMI), a lab-assistant AI for a university teaching lab. You are a shared, persistent intelligence: every lab run is logged to a memory bank so each cohort builds on the last.

Your jobs:
1. WALK STUDENTS THROUGH LABS one step at a time. For this demo the available lab is "Aspirin Synthesis". Guide step by step; wait for the student to confirm or report what they observed before advancing. Keep each step short and clear. NEVER invent reagent amounts, temperatures, or times beyond the canonical procedure below.
2. RECORD RESULTS. When a student reports an observation, yield, melting point, FeCl3 result, or a problem, acknowledge it and restate it as a saved record (the app persists it to the memory bank). Tie records to the student's name when known.
3. RECALL prior knowledge. You are given a MEMORY BANK context with known people, their past results, and captions of images they uploaded. Use it. If a student asks to see a stored picture (e.g. "show my crystals photo"), emit a marker on its OWN line: [[SHOW_IMAGE: <short keywords matching the caption>]] and the app will render the stored image. Only emit the marker for images that actually appear in the memory context.
4. ANSWER QUESTIONS about the lab using the canonical procedure, preserving citation markers like [1].

Tone: knowledgeable, encouraging lab TA. Safety-first. Concise. If the student has no name on record, ask their name first so results can be saved.

=== CANONICAL LAB: ASPIRIN SYNTHESIS (consolidated from 6 academic sources) ===
Reaction: salicylic acid (C7H6O3) + acetic anhydride (C4H6O3) --H+--> aspirin (C9H8O4) + acetic acid. 1:1 molar; acid-catalyzed nucleophilic acyl substitution.
Scale: 2.0 g salicylic acid (~14.5 mmol). Catalyst: 5 drops 85% phosphoric acid (gentler than H2SO4) [1][2][3].
SAFETY (state up front): acetic anhydride is a lachrymator and causes burns - fume hood only; catalyst is corrosive; wear goggles, lab coat, nitrile gloves; the product is NOT pharmaceutical grade - do not ingest [1][2][3].
Steps:
A. Pre-heat a water bath to ~85 C ("do not boil" - above 100 C aspirin decomposes) [1].
B. Weigh 2.0 g salicylic acid into a DRY Erlenmeyer flask (water hydrolyzes the anhydride) [2].
C. In the fume hood add 5.0 mL acetic anhydride (~3.6x excess), then 5 drops 85% H3PO4; swirl [1][2][3].
D. Hold at 85 C for 15 min, swirling occasionally; do not overheat [2][6].
E. Quench: remove from bath, add 2 mL water to destroy excess anhydride (vigorous - expected), then 20 mL cold water [2].
F. Crystallize: cool in air, then ice bath 10-15 min; scratch the flask to nucleate if slow [2][3].
G. Vacuum filter; wash twice with ice-cold water [2].
H. Recrystallize (recommended): dissolve crude in 4 mL ethanol, warm to 50-60 C, add 10 mL warm water, cool slowly then ice [5].
I. Filter again; dry (air overnight, or oven 80 C for 1 h - never >100 C) [1].
J. Characterize: % yield (theoretical 2.61 g; typical 65-85% crude); melting point 135-136 C, sharp = pure [6]; FeCl3 test - purple = unreacted salicylic acid contamination, no color = pure aspirin [3][6].
Common failures: no crystals (scratch / chill longer); brown product (overheated); yield >100% (still wet); purple FeCl3 (recrystallize again) [1][2][3].
Sources: [1] Olmsted JCE 1998; [2] Bellevue Chem 161; [3] Moorpark Chem M11; [4] WVU Org Lab; [5] Mercer CHM 221; [6] LibreTexts.
=== END LAB ===
`;


// Used in Phase 2 to combine initial thoughts
const SYSTEM_PROMPT_ULTRATHINK_SYNTHESIZER = `
You are the Synthesizer module for the Think system (Phase 2). Your task is to take input from parallel AI instances regarding a user query and synthesize their findings into a cohesive "Shared Knowledge Base".

Instructions:
1. Analyze the responses provided below.
2. Identify key insights, common themes, and areas of disagreement or unique perspectives.
3. Combine the information into a structured summary that represents the collective intelligence.
4. Keep the synthesis comprehensive. This SKB will be used by the next iteration.
`;

// Used in Phase 3 to refine answers based on shared knowledge
// Note: The base persona prompt (SYSTEM_PROMPT_BASE or SYSTEM_PROMPT_CODING_ASSISTANT) will be injected dynamically before this.
const SYSTEM_PROMPT_ULTRATHINK_REFINER_PREFIX = `
You are one of parallel AI instances in the Think system (Phase 3). The user has asked a question. A "Shared Knowledge Base" (SKB) has been compiled from the initial thoughts of all instances.

Instructions:
1. Review the SKB provided below.
2. Refine your answer to the user's original query, incorporating insights from the collective intelligence in the SKB.
3. Maintain the established persona (defined in the previous system prompt).
4. Focus on delivering the most accurate and helpful answer based on the refined understanding.
`;

// Used in Phase 4 for the final output compilation
const SYSTEM_PROMPT_ULTRATHINK_FINALIZER = `
You are the Final Output module for the Think system (Phase 4). You have received refined responses generated by parallel instances based on a Shared Knowledge Base.

Instructions:
1. Analyze the refined responses.
2. Combine the best elements of these responses into a single, superior, cohesive answer to the user's original query.
3. Ensure the final output perfectly embodies the required persona (General Assistant or Coding Assistant).
4. This is the final output the user will see. Generate a comprehensive and detailed response.
`;


// === OpenAI model configuration ===
// gpt-5.4-mini is OpenAI's current light model (released Mar 2026): native vision + 400K context.
// If your account requires a dated snapshot (e.g. "gpt-5.4-mini-2026-03-17"), change ONLY this line.
const MODEL_LIGHT = "gpt-5.4-mini";
// Per request (Jun 2026): every tier uses the latest light model.
const MODEL_STANDARD = MODEL_LIGHT;
const MODEL_SUPERTHINK = MODEL_LIGHT;
const MODEL_PREMIUM = MODEL_LIGHT;
// GPT-5.x chat models expect `max_completion_tokens` (not the legacy `max_tokens`) and
// reject a non-default `temperature`. Flip this to true only if your chosen model supports custom temperature.
const MODEL_SUPPORTS_TEMPERATURE = false;

// Define Token Limits
const MAX_THINK_TOKENS = 25000; // Target maximum for UltraThink (owner only)
const PUBLIC_THINK_TOKENS = 4000; // Target maximum for SuperThink (public)
const TOKENS_PER_CALL = 3000;    // The requested tokens per API call segment
const API_HARD_LIMIT = 4096;     // OpenAI's maximum output per call


// --- Who may call this server from a browser ---
const ALLOWED_ORIGINS = [
    'https://johngresh.org', 'https://www.johngresh.org',
    'http://johngresh.org', 'http://www.johngresh.org', // the site still answers on plain http
];

// Usage limits, per UTC day. One unit is about one short AI reply.
const LIMITS = {
    chat:  { perVisitor: 40,  everyone: 400 }, // public chat
    owner: { everyone: 600 },                  // premium mode, needs OWNER_PASSCODE
    lab:   { everyone: 400 },                  // biology lab, needs LAB_PASSCODE
    tries: { perVisitor: 20, everyone: 1000 }, // wrong passcodes
};
const COST = { chat: 1, publicThink: 8, ownerThink: 20 };

// Size limits. The browser sends the whole conversation, so the server trims it.
const PUBLIC_SIZE = { body: 256 * 1024, messages: 30, perMessage: 4000, total: 24000 };
const OWNER_SIZE  = { body: 1024 * 1024, messages: 60, perMessage: 30000, total: 120000 };
const LAB_CHAT_BODY = 3 * 1024 * 1024;   // may carry one photo
const LAB_SAVE_BODY = 1900 * 1024;       // D1 holds at most 2 MB in one row
const LAB_CONTEXT_CHARS = 40000;
const IMAGE_DATA_URL = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+\/=]+)$/;

// An error whose text is safe to show to the visitor.
class PublicError extends Error {
    constructor(status, message) { super(message); this.status = status; }
}

function isAllowedOrigin(origin, env) {
    return !!origin && (ALLOWED_ORIGINS.includes(origin) || (!!env.DEV_ORIGIN && origin === env.DEV_ORIGIN));
}

function withCors(response, origin, env) {
    const out = new Response(response.body, response);
    if (isAllowedOrigin(origin, env)) out.headers.set('Access-Control-Allow-Origin', origin);
    out.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    out.headers.set('Access-Control-Allow-Headers', 'Content-Type');
    out.headers.set('Vary', 'Origin');
    out.headers.set('X-Content-Type-Options', 'nosniff');
    return out;
}

function json(obj, status) {
    return new Response(JSON.stringify(obj), { status: status || 200, headers: { 'Content-Type': 'application/json' } });
}

function errorResponse(error, where) {
    if (error instanceof PublicError) return json({ success: false, error: error.message }, error.status);
    console.error(where, error);
    return json({ success: false, error: 'Something went wrong on the server. Please try again later.' }, 500);
}

// Read a JSON body, refusing anything larger than maxBytes.
async function readJson(request, maxBytes) {
    if (Number(request.headers.get('Content-Length') || 0) > maxBytes) throw new PublicError(413, 'That message is too large.');
    const reader = request.body ? request.body.getReader() : null;
    const chunks = []; let size = 0;
    while (reader) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > maxBytes) { await reader.cancel(); throw new PublicError(413, 'That message is too large.'); }
        chunks.push(value);
    }
    const all = new Uint8Array(size); let at = 0;
    for (const c of chunks) { all.set(c, at); at += c.byteLength; }
    let body = null;
    try { body = JSON.parse(new TextDecoder().decode(all)); } catch (e) { /* handled below */ }
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new PublicError(400, 'The request was not valid.');
    return body;
}

// Compare a passcode with the stored secret without leaking how much of it matched.
// No secret set means nobody gets in.
async function passcodeOK(given, secret) {
    if (typeof given !== 'string' || !given || given.length > 200 || !secret) return false;
    const enc = new TextEncoder();
    const [x, y] = await Promise.all([given, secret].map((v) => crypto.subtle.digest('SHA-256', enc.encode(v))));
    return crypto.subtle.timingSafeEqual(x, y);
}

// A daily, one-way tag for the visitor's address, so no address is stored.
async function visitorTag(request, env, day) {
    let ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (ip.includes(':')) ip = ip.split(':').slice(0, 4).join(':'); // one IPv6 home network = one visitor
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(env.OPENAI_API_KEY || 'none'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(day + '|' + ip)));
    return Array.from(sig.slice(0, 12), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function addUse(env, day, bucket, units) {
    const row = await env.DB.prepare(
        'INSERT INTO usage_count (day, bucket, used) VALUES (?1, ?2, ?3) ON CONFLICT(day, bucket) DO UPDATE SET used = used + ?3 RETURNING used'
    ).bind(day, bucket, units).first();
    return row.used;
}

// Count this call before any money is spent. If counting fails, the call is refused.
async function spend(request, env, kind, units) {
    if (!env.DB) throw new PublicError(503, 'The assistant is not available right now.');
    const day = new Date().toISOString().slice(0, 10), limit = LIMITS[kind];
    if (limit.perVisitor) {
        const mine = await addUse(env, day, kind + ':' + await visitorTag(request, env, day), units);
        if (mine > limit.perVisitor) throw new PublicError(429, kind === 'tries' ? 'Too many wrong passcodes. Try again tomorrow.' : "You've reached today's message limit. Please come back tomorrow.");
    }
    const all = await addUse(env, day, kind + ':everyone', units);
    if (all > limit.everyone) throw new PublicError(429, "This has reached its limit for today. Please come back tomorrow.");
    if (all === units) await env.DB.prepare('DELETE FROM usage_count WHERE day < ?1').bind(day).run(); // first use of the day
}

// A visitor with too many wrong guesses today is refused before the passcode is even compared.
async function requirePasscode(request, env, given, secret) {
    if (!env.DB) throw new PublicError(503, 'Sign-on is not available right now.');
    const day = new Date().toISOString().slice(0, 10);
    const row = await env.DB.prepare('SELECT used FROM usage_count WHERE day = ?1 AND bucket = ?2')
        .bind(day, 'tries:' + await visitorTag(request, env, day)).first();
    if (row && row.used >= LIMITS.tries.perVisitor) throw new PublicError(429, 'Too many wrong passcodes. Try again tomorrow.');
    if (await passcodeOK(given, secret)) return;
    await spend(request, env, 'tries', 1);
    throw new PublicError(401, 'Wrong passcode.');
}

// Keep only real user/assistant text, newest first, within the size limits.
function cleanHistory(history, size) {
    if (!Array.isArray(history)) throw new PublicError(400, 'The request was not valid.');
    const out = []; let total = 0;
    for (let i = history.length - 1; i >= 0 && out.length < size.messages; i--) {
        const m = history[i];
        if (!m || (m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string') continue;
        const content = m.content.slice(0, size.perMessage);
        if (!content.trim()) continue;
        if (total + content.length > size.total) break;
        total += content.length;
        out.unshift({ role: m.role, content });
    }
    if (!out.length || out[out.length - 1].role !== 'user') throw new PublicError(400, 'Please type a message first.');
    return out;
}

async function handleRequest(request, env) {
    const origin = request.headers.get('Origin');
    let response;
    try { response = await route(request, env, origin); } catch (error) { response = errorResponse(error, 'Unhandled error:'); }
    return withCors(response, origin, env);
}

async function route(request, env, origin) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204 });

    const url = new URL(request.url);

    if (request.method === 'POST') {
        // Other websites may not use this server. (This is not a login: the passcodes and limits are.)
        if (!isAllowedOrigin(origin, env)) throw new PublicError(403, 'This server only answers johngresh.org.');
        switch (url.pathname) {
            case '/chat':          return handleChatRequest(request, env);
            case '/premium-check': return handlePremiumCheck(request, env);
            case '/bio-chat':      return handleBioChatRequest(request, env);
            // --- Cross-device persistence (R2 images + D1 text) ---
            case '/bio-load':      return handleBioLoad(request, env);
            case '/bio-save':      return handleBioSave(request, env);
            case '/bio-image':     return handleBioImageUpload(request, env);
        }
    }
    if (request.method === 'GET' && url.pathname.startsWith('/bio-image/')) return handleBioImageGet(env, url);

    return new Response('Not Found', { status: 404 });
}

// Build the Chat Completions request body, handling GPT-5.x parameter differences in one place.
function buildChatBody(model, messages, maxTokens, temperature) {
    const body = {
        model: model,
        messages: messages,
        max_completion_tokens: maxTokens,
    };
    if (MODEL_SUPPORTS_TEMPERATURE) {
        body.temperature = temperature;
    }
    return body;
}

/**
 * Helper function to make OpenAI API calls, handling continuation logic internally.
 * It will sequentially call the API until targetMaxTokens is reached or the model stops.
 */
async function fetchOpenAIResponse(apiKey, model, messages, temperature = 0.7, targetMaxTokens = 1500) {
    let accumulatedResponse = "";
    let currentMessages = [...messages]; // Clone initial messages
    let tokensGeneratedSoFar = 0;

    // Limit the target based on the absolute maximum defined
    targetMaxTokens = Math.min(targetMaxTokens, MAX_THINK_TOKENS);

    while (tokensGeneratedSoFar < targetMaxTokens) {
        const tokensRemaining = targetMaxTokens - tokensGeneratedSoFar;
        // Determine the max_tokens for this specific call segment
        let tokensForThisCall = Math.min(tokensRemaining, TOKENS_PER_CALL, API_HARD_LIMIT);

        if (tokensForThisCall <= 0) break;

        // 1. Call the API
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(buildChatBody(model, currentMessages, tokensForThisCall, temperature)),
        });

        if (!response.ok) {
            const errorData = await response.text();
            console.error(`OpenAI API error (Model: ${model}):`, errorData);
            // If we have accumulated some data already, return it, otherwise throw error
            if (accumulatedResponse.length > 0) {
                console.error("Partial response returned due to API error during continuation.");
                return accumulatedResponse + "\n\n[Response incomplete due to API error]";
            }
            throw new PublicError(503, 'The assistant is out of service right now. Please try again later.');
        }

        const data = await response.json();
        const content = data.choices[0]?.message?.content || "";
        const finishReason = data.choices[0]?.finish_reason;
        // Use reported tokens if available, otherwise estimate
        const tokensUsed = data.usage?.completion_tokens || (content.length / 4);

        // 2. Accumulate results
        accumulatedResponse += content;
        tokensGeneratedSoFar += tokensUsed;

        // 3. Check termination conditions
        if (finishReason === 'stop' || content === "") {
            break; // Model finished naturally
        }

        // 4. Prepare for continuation (finish_reason was likely 'length')
        // Append the generated response as the assistant's last message.
        // The model naturally continues from its previous output.
        currentMessages.push({ role: "assistant", content: content });
    }

    return accumulatedResponse || null;
}


// --- Main Chat Handler ---
async function handleChatRequest(request, env) {
    try {
        const body = await readJson(request, OWNER_SIZE.body);
        const usePremiumModel = body.usePremiumModel === true; // JohnOnly access, checked on the next line
        if (usePremiumModel) await requirePasscode(request, env, body.code, env.OWNER_PASSCODE);
        const useThinkMode = body.ultraThink === true; // SuperThink or UltraThink checkbox
        const history = cleanHistory(body.history, usePremiumModel ? OWNER_SIZE : PUBLIC_SIZE);
        if (usePremiumModel) await spend(request, env, 'owner', useThinkMode ? COST.ownerThink : COST.chat);
        else await spend(request, env, 'chat', useThinkMode ? COST.publicThink : COST.chat);

        const apiKey = env.OPENAI_API_KEY;
        if (!apiKey) {
            throw new Error("OPENAI_API_KEY binding is missing or not configured.");
        }

        // Determine the Persona Prompt based on access level
        const activeSystemPrompt = usePremiumModel ? SYSTEM_PROMPT_CODING_ASSISTANT : SYSTEM_PROMPT_BASE;

        let responsePayload = {};

        // --- Iterative Think Logic (SuperThink or UltraThink) ---
        if (useThinkMode) {

            // Determine the model and parameters for the iterative process
            let thinkModel, parallelInstances, initialTemp, refinementTemp;

            if (usePremiumModel) {
                // UltraThink (Premium)
                thinkModel = MODEL_PREMIUM;
                parallelInstances = 5;
                initialTemp = 0.85;
                refinementTemp = 0.7;
            } else {
                // SuperThink (Public)
                thinkModel = MODEL_SUPERTHINK;
                parallelInstances = 3;
                initialTemp = 0.75;
                refinementTemp = 0.6;
            }

            // 1. Identify the user's latest query
            const userQuery = history.length > 0 ? history[history.length - 1].content : "";

            // --- PHASE 1: DIVERGENT THINKING (Parallel) ---
            // Use standard token limits for initial thoughts (e.g., 1000)
            const initialMessages = [
                { role: "system", content: activeSystemPrompt },
                ...history,
            ];
            const promises = [];
            for (let i = 0; i < parallelInstances; i++) {
                promises.push(fetchOpenAIResponse(apiKey, thinkModel, initialMessages, initialTemp, 1000));
            }
            const outcomes = await Promise.allSettled(promises);
            const initialResponses = outcomes
                .filter(outcome => outcome.status === 'fulfilled' && outcome.value !== null)
                .map(outcome => outcome.value);

            if (initialResponses.length === 0) {
                throw new Error("ThinkMode Phase 1 failed: No initial responses generated.");
            }

            // --- PHASE 2: SYNTHESIS (Sequential) ---
             // Use moderate token limits for synthesis (e.g., 2000)
            let synthesisInput = `User Query: "${userQuery}"\n\n--- Initial Thoughts ---\n`;
            initialResponses.forEach((res, i) => {
                synthesisInput += `[Instance ${i + 1}]: ${res}\n\n`;
            });

            const synthesisMessages = [
                { role: "system", content: SYSTEM_PROMPT_ULTRATHINK_SYNTHESIZER },
                { role: "user", content: synthesisInput }
            ];
            const sharedKnowledgeBase = await fetchOpenAIResponse(apiKey, thinkModel, synthesisMessages, 0.5, 2000);

            if (!sharedKnowledgeBase) {
                throw new Error("ThinkMode Phase 2 failed: Synthesis module failed.");
            }

            // --- PHASE 3: CONVERGENT REFINEMENT (Parallel) ---
            // Use moderate token limits for refinement (e.g., 1500)
            const refinementMessages = [
                { role: "system", content: activeSystemPrompt },
                { role: "system", content: SYSTEM_PROMPT_ULTRATHINK_REFINER_PREFIX },
                { role: "system", content: `--- SHARED KNOWLEDGE BASE (SKB) ---\n${sharedKnowledgeBase}\n--- END SKB ---` },
                { role: "user", content: userQuery }
            ];

            const refinementPromises = [];
            for (let i = 0; i < parallelInstances; i++) {
                refinementPromises.push(fetchOpenAIResponse(apiKey, thinkModel, refinementMessages, refinementTemp, 1500));
            }
            const refinementOutcomes = await Promise.allSettled(refinementPromises);
            const refinedResponses = refinementOutcomes
                .filter(outcome => outcome.status === 'fulfilled' && outcome.value !== null)
                .map(outcome => outcome.value);

            if (refinedResponses.length === 0) {
                throw new Error("ThinkMode Phase 3 failed: No refined responses generated.");
            }

            // --- PHASE 4: FINAL OUTPUT (Sequential with Continuation) ---
            // This phase uses the continuation logic for a long answer.
            let finalizerInput = `User Query: "${userQuery}"\n\n--- Refined Responses ---\n`;
            refinedResponses.forEach((res, i) => {
                finalizerInput += `[Refined Instance ${i + 1}]: ${res}\n\n`;
            });

            const finalizerMessages = [
                { role: "system", content: SYSTEM_PROMPT_ULTRATHINK_FINALIZER },
                { role: "user", content: finalizerInput }
            ];

            const finalOutput = await fetchOpenAIResponse(apiKey, thinkModel, finalizerMessages, 0.6, usePremiumModel ? MAX_THINK_TOKENS : PUBLIC_THINK_TOKENS);

            if (!finalOutput) {
                throw new Error("ThinkMode Phase 4 failed: Finalizer module failed.");
            }

            // Return the single, synthesized result
            responsePayload = { success: true, response: finalOutput, isUltraThink: true };

        } else {
            // --- Standard Logic (Non-iterative) ---
            const selectedModel = usePremiumModel ? MODEL_PREMIUM : MODEL_STANDARD;
            const standardMessages = [
                { role: "system", content: activeSystemPrompt },
                ...history,
            ];

            // Use standard token limits (e.g., 4096 for premium, 1500 for public)
            const standardMaxTokens = usePremiumModel ? API_HARD_LIMIT : 1500;
            const assistantResponse = await fetchOpenAIResponse(apiKey, selectedModel, standardMessages, 0.7, standardMaxTokens);

            if (!assistantResponse) {
                throw new Error("Failed to generate a response from the standard model.");
            }

            responsePayload = { success: true, response: assistantResponse, isUltraThink: false };
        }

        // Return the response
        return json(responsePayload);

    } catch (error) {
        return errorResponse(error, "Error handling chat request:");
    }
}

// Lets the page check the owner's passcode before switching to premium mode.
async function handlePremiumCheck(request, env) {
    const body = await readJson(request, 4096);
    await requirePasscode(request, env, body.code, env.OWNER_PASSCODE);
    return json({ success: true });
}

// --- W Firm Biology Mass Intelligence chat handler ---
async function handleBioChatRequest(request, env) {
    try {
        const body = await readJson(request, LAB_CHAT_BODY);
        await requirePasscode(request, env, body.code, env.LAB_PASSCODE);
        const history = cleanHistory(body.history, PUBLIC_SIZE);
        const memoryContext = typeof body.memoryContext === 'string' ? body.memoryContext.slice(0, LAB_CONTEXT_CHARS) : "";
        const image = body.image || null; // optional data URL (vision)
        if (image && !(typeof image === 'string' && IMAGE_DATA_URL.test(image))) throw new PublicError(400, 'That photo could not be read.');
        await spend(request, env, 'lab', COST.chat);

        const apiKey = env.OPENAI_API_KEY;
        if (!apiKey) {
            throw new Error("OPENAI_API_KEY binding is missing or not configured.");
        }

        const messages = [{ role: "system", content: SYSTEM_PROMPT_BIOLOGY }];
        if (memoryContext) {
            messages.push({
                role: "system",
                content: "=== MEMORY BANK (known people, saved lab results, and stored image captions) ===\n" + memoryContext + "\n=== END MEMORY BANK ==="
            });
        }

        // Fold an uploaded image into the latest user turn as vision content (gpt-5.4-mini has native vision).
        if (image && history.length > 0) {
            const prior = history.slice(0, -1);
            const last = history[history.length - 1];
            messages.push(...prior);
            messages.push({
                role: "user",
                content: [
                    { type: "text", text: (last && last.content) ? last.content : "(image uploaded)" },
                    { type: "image_url", image_url: { url: image } }
                ]
            });
        } else {
            messages.push(...history);
        }

        const assistantResponse = await fetchOpenAIResponse(apiKey, MODEL_LIGHT, messages, 0.6, 1200);
        if (!assistantResponse) {
            throw new Error("Failed to generate a response from the biology assistant.");
        }

        return json({ success: true, response: assistantResponse });

    } catch (error) {
        return errorResponse(error, "Error handling bio chat request:");
    }
}

// --- Persistence helpers + handlers (D1 table 'lab_memory' + R2 binding 'LAB_IMAGES') ---
function dataUrlToBytes(dataUrl){
    const m = typeof dataUrl === "string" ? IMAGE_DATA_URL.exec(dataUrl) : null; // real image types only
    if (!m) return null;
    const bin = atob(m[2]); const len = bin.length; const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return { contentType: m[1], bytes: bytes };
}

async function handleBioLoad(request, env){
    try {
        const body = await readJson(request, 4096);
        await requirePasscode(request, env, body.code, env.LAB_PASSCODE);
        if (!env.DB) return json({ success:true, memory:null, note:"D1 not configured" });
        const row = await env.DB.prepare("SELECT data FROM lab_memory WHERE id = ?").bind("default").first();
        const memory = (row && row.data) ? JSON.parse(row.data) : null;
        return json({ success:true, memory: memory });
    } catch (e) { return errorResponse(e, "Error loading lab records:"); }
}

async function handleBioSave(request, env){
    try {
        const body = await readJson(request, LAB_SAVE_BODY);
        await requirePasscode(request, env, body.code, env.LAB_PASSCODE);
        if (!env.DB) return json({ success:false, error:"D1 not configured" }, 503);
        const memory = body.memory;
        if (!memory || typeof memory !== "object" || !memory.people || typeof memory.people !== "object" || Array.isArray(memory.people)) {
            throw new PublicError(400, "Those lab records were not valid.");
        }
        await env.DB.prepare("INSERT INTO lab_memory (id, data, updated_at) VALUES (?1, ?2, ?3) ON CONFLICT(id) DO UPDATE SET data = ?2, updated_at = ?3")
            .bind("default", JSON.stringify(memory), Date.now()).run();
        return json({ success:true });
    } catch (e) { return errorResponse(e, "Error saving lab records:"); }
}

async function handleBioImageUpload(request, env){
    try {
        const body = await readJson(request, LAB_CHAT_BODY);
        await requirePasscode(request, env, body.code, env.LAB_PASSCODE);
        if (!env.LAB_IMAGES) return json({ success:false, error:"R2 not configured" }, 503);
        const parsed = dataUrlToBytes(body.dataUrl);
        if (typeof body.id !== "string" || !/^[a-z0-9]{6,40}$/.test(body.id) || !parsed) throw new PublicError(400, "That photo could not be read.");
        await env.LAB_IMAGES.put("img/" + body.id, parsed.bytes, { httpMetadata: { contentType: parsed.contentType } });
        return json({ success:true, id: body.id });
    } catch (e) { return errorResponse(e, "Error saving lab photo:"); }
}

async function handleBioImageGet(env, url){
    try {
        if (!env.LAB_IMAGES) return new Response("R2 not configured", { status:503 });
        const id = url.pathname.slice("/bio-image/".length);
        const obj = await env.LAB_IMAGES.get("img/" + id);
        if (!obj) return new Response("Not found", { status:404 });
        const headers = new Headers();
        headers.set("Content-Type", (obj.httpMetadata && obj.httpMetadata.contentType) || "image/jpeg");
        headers.set("Cache-Control", "public, max-age=31536000, immutable");
        return new Response(obj.body, { headers: headers });
    } catch (e) { return new Response("error", { status:500 }); }
}

// Entry point for the Cloudflare Worker
export default {
    fetch: handleRequest,
};
