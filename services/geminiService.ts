
import { GoogleGenAI, Type } from "@google/genai";
import { Subscription, BillingCycle, Currency, SubStatus } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeSaaSStack = async (subscriptions: Subscription[]) => {
  if (!process.env.API_KEY) throw new Error("Missing API Key");

  const subListString = subscriptions
    .map(s => `- ${s.name}: $${s.price}/${s.billingCycle} (${s.category})`)
    .join("\n");

  const prompt = `Analyze this SaaS stack for a small business. Identify:
1. Overlapping tools.
2. Potential savings.
3. Risks (unassigned owners).

Subscriptions:
${subListString}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a world-class SaaS spend consultant. Provide concise, high-impact advice in Markdown.",
        temperature: 0.7,
      }
    });
    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Error generating analysis.";
  }
};

export const parseSubscriptionFromImage = async (base64Data: string, mimeType: string): Promise<Partial<Subscription> | null> => {
  if (!process.env.API_KEY) throw new Error("Missing API Key");

  const imagePart = {
    inlineData: {
      data: base64Data,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: "Extract subscription details from this image. Look for service name, price, currency, frequency, and next renewal date (YYYY-MM-DD)."
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            price: { type: Type.NUMBER },
            currency: { type: Type.STRING, enum: ['USD', 'EUR', 'GBP'] },
            billingCycle: { type: Type.STRING, enum: ['Monthly', 'Yearly'] },
            category: { type: Type.STRING },
            nextRenewal: { type: Type.STRING }
          },
          required: ["name", "price", "currency", "billingCycle"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    return null;
  }
};

export const discoverSubscriptions = async (existingToolNames: string[]): Promise<Partial<Subscription>[]> => {
  if (!process.env.API_KEY) throw new Error("Missing API Key");

  // In a real app, we would fetch Gmail messages here.
  // For this "Auto-Sync" demo, we ask Gemini to simulate finding tools that an SME usually has but hasn't tracked yet.
  const prompt = `Act as an automated email scanner. I have already tracked these tools: [${existingToolNames.join(', ')}]. 
  Scan my (simulated) inbox for other common SME subscriptions like Slack, Canva, Zoom, AWS, or LinkedIn. 
  Generate 3-5 high-probability new subscriptions with realistic prices, monthly/yearly cycles, and calculated renewal dates starting from today.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              price: { type: Type.NUMBER },
              currency: { type: Type.STRING, enum: ['USD', 'EUR', 'GBP'] },
              billingCycle: { type: Type.STRING, enum: ['Monthly', 'Yearly'] },
              category: { type: Type.STRING },
              nextRenewal: { type: Type.STRING, description: "YYYY-MM-DD" }
            },
            required: ["name", "price", "currency", "billingCycle", "nextRenewal"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (e) {
    return [];
  }
};

export const parseBulkInboxText = async (text: string): Promise<Partial<Subscription>[]> => {
  if (!process.env.API_KEY) throw new Error("Missing API Key");

  const prompt = `Search the following text for SaaS subscriptions.
  Inbox Content: "${text}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              price: { type: Type.NUMBER },
              currency: { type: Type.STRING, enum: ['USD', 'EUR', 'GBP'] },
              billingCycle: { type: Type.STRING, enum: ['Monthly', 'Yearly'] },
              category: { type: Type.STRING },
              nextRenewal: { type: Type.STRING }
            },
            required: ["name", "price", "currency", "billingCycle"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (e) {
    return [];
  }
};
