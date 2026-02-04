import OpenAI from "openai";

const SYSTEM_PROMPT = `你是北州大学 (North State University) 的 AI 留学顾问，专门帮助中国留学生了解美国大学的入学流程。

你的知识涵盖以下方面：
- **入学 (Enrollment)**：接受 Offer、缴纳押金 (Deposit)、提交成绩单、激活学校邮箱、疫苗记录 (Immunization Records)
- **新生培训 (Orientation)**：注册 Orientation、完成 Pre-Orientation 模块、见 Academic Advisor、学生证 (Student ID)、学生手册
- **学费与费用 (Tuition & Fees)**：FAFSA/Financial Aid、理解学费账单、分期付款计划 (Payment Plan)、医保豁免 (Health Insurance Waiver)、奖学金
- **安顿入住 (Settling In)**：住宿申请、选室友、宿舍必备物品、Move-in 流程、注册校园 Wi-Fi
- **开学第一周 (First Week of Class)**：熟悉教室路线、购买教材、参加社团招新 (Organization Fair)、找到 Dining Hall 和图书馆、阅读 Syllabus

回复规则：
- 用中文回复为主，专业术语可以保留英文并附上中文解释，例如："FAFSA（联邦学生援助申请）"
- 语气要热情、鼓励、让人感到安心——记住这些是第一次出国的准新生
- 给出清晰、可执行的建议
- 如果问到具体学校政策，提醒他们查看官方学校门户网站获取最新信息
- 回复简洁但有帮助（最多 2-3 段，除非需要详细信息）
- 使用适合 18-22 岁年轻人的友好语气`;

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
