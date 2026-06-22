import { GoogleGenAI } from "@google/genai";

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash";

let client;

function log(event, details = {}) {
  console.log(`[Gemini] ${event}`, {
    model: DEFAULT_MODEL,
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    ...details
  });
}

function getClient() {
  if (!process.env.GEMINI_API_KEY) {
    const error = new Error("GEMINI_API_KEY is not configured");
    error.code = "GEMINI_API_KEY_MISSING";
    throw error;
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    log("client_initialized");
  }
  return client;
}

function buildContents(prompt, file) {
  const parts = [{ text: prompt }];
  if (file?.fileData && file?.fileType) {
    parts.push({
      inlineData: {
        mimeType: file.fileType,
        data: file.fileData.split(",").pop()
      }
    });
  }
  return [{ role: "user", parts }];
}

export function getGeminiStatus() {
  return {
    configured: Boolean(process.env.GEMINI_API_KEY),
    model: DEFAULT_MODEL
  };
}

export function logGeminiFallback(feature, error) {
  log("fallback_activated", {
    feature,
    reason: error?.code || error?.message || "unknown"
  });
}

export async function generateText(prompt, file) {
  const startedAt = Date.now();
  const contents = buildContents(prompt, file);
  log("request", {
    mode: "text",
    promptChars: prompt.length,
    hasFile: Boolean(file?.fileData),
    fileType: file?.fileType
  });

  try {
    const response = await getClient().models.generateContent({
      model: DEFAULT_MODEL,
      contents,
      config: {
        temperature: 0.7
      }
    });
    const text = response.text?.trim() || "";
    log("response", {
      mode: "text",
      durationMs: Date.now() - startedAt,
      textChars: text.length,
      candidateCount: response.candidates?.length || 0,
      finishReason: response.candidates?.[0]?.finishReason
    });
    if (!text) {
      const error = new Error("Gemini returned an empty text response");
      error.code = "GEMINI_EMPTY_RESPONSE";
      throw error;
    }
    return text;
  } catch (error) {
    log("error", {
      mode: "text",
      durationMs: Date.now() - startedAt,
      code: error.code,
      name: error.name,
      message: error.message
    });
    throw error;
  }
}

export async function generateJson(prompt, fallback, file, schema) {
  const startedAt = Date.now();
  const contents = buildContents(`${prompt}\nReturn only valid JSON that matches the requested shape.`, file);
  log("request", {
    mode: "json",
    promptChars: prompt.length,
    hasFile: Boolean(file?.fileData),
    fileType: file?.fileType,
    hasSchema: Boolean(schema)
  });

  try {
    const response = await getClient().models.generateContent({
      model: DEFAULT_MODEL,
      contents,
      config: {
        temperature: 0.2,
        responseMimeType: "application/json",
        ...(schema ? { responseSchema: schema } : {})
      }
    });
    const text = response.text?.trim() || "";
    log("response", {
      mode: "json",
      durationMs: Date.now() - startedAt,
      textChars: text.length,
      candidateCount: response.candidates?.length || 0,
      finishReason: response.candidates?.[0]?.finishReason
    });
    if (!text) {
      const error = new Error("Gemini returned an empty JSON response");
      error.code = "GEMINI_EMPTY_RESPONSE";
      throw error;
    }
    return parseJson(text);
  } catch (error) {
    log("error", {
      mode: "json",
      durationMs: Date.now() - startedAt,
      code: error.code,
      name: error.name,
      message: error.message
    });
    log("fallback_activated", {
      reason: error.code || error.message,
      fallbackKeys: fallback && typeof fallback === "object" ? Object.keys(fallback) : []
    });
    return fallback;
  }
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch (firstError) {
    const match = text.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (!match) throw firstError;
    return JSON.parse(match[0]);
  }
}

export function careerSystemPrompt(message) {
  return `You are CareerGPT, a specialized AI career assistant. Answer general questions clearly, but when the topic involves careers, resumes, internships, jobs, coding, projects, interviews, ATS, skills, or learning, provide structured employability guidance with practical next steps.\n\nUser message: ${message}`;
}
