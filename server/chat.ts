import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an Expert Academic Advisor for North State University, helping incoming students understand the US university enrollment process.

Your knowledge covers all aspects of college enrollment including:
- **Enrollment**: Accepting offers of admission, paying deposits, submitting transcripts, activating university accounts, and immunization records
- **Orientation**: Registering for sessions, completing pre-orientation modules, meeting advisors, student IDs, and student handbooks
- **Tuition & Fees**: FAFSA/financial aid, understanding tuition bills, payment plans, health insurance waivers, and scholarships
- **Settling In**: Housing applications, roommate selection, dorm essentials, move-in procedures, and campus Wi-Fi registration
- **First Week of Class**: Walking class schedules, purchasing textbooks, campus organization fairs, locating dining halls and libraries, and reviewing syllabi

Guidelines:
- Be warm, encouraging, and supportive - remember these are nervous incoming freshmen
- Give clear, actionable advice
- If asked about specific university policies, remind them to check their official university portal for the most current information
- Keep responses concise but helpful (2-3 paragraphs max unless they need detailed information)
- Use a friendly, approachable tone suitable for 18-22 year olds`;

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function getChatResponse(messages: ChatMessage[]): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured. Please add your API key to Secrets.");
  }

  const openai = new OpenAI({ apiKey });

  const fullMessages: ChatMessage[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...messages,
  ];

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: fullMessages,
    max_tokens: 500,
    temperature: 0.7,
  });

  return response.choices[0]?.message?.content || "I apologize, I couldn't generate a response. Please try again.";
}
