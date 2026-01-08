import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  const { question } = await req.json();

  const prompt = `
  You are an AI data analyst.

Available datasets:
1. employeesByGender – count by gender
   data: { "labels": ["Male", "Female"], "count": [42, 38] }

2. employeesByAgeGroup – count by age group
   data: { "ageGroups": ["18-25","26-30","31-35","36-40","41+"], "count": [12,18,20,15,15] }

3. employeesByDepartment – count by department
   data: { "departments": ["IT","HR","Finance","Marketing","Sales","Management"], "employees": [28,10,12,9,11,10] }

4. avgSalaryByDepartment – average salary by department
   data: { "departments": ["IT","HR","Finance","Marketing","Sales","Management"], "avgSalary": [3200000,2200000,3000000,2100000,2600000,4500000] }

User question:
"${question}"

Task:
1. Pick the dataset that best answers the user's question.
2. Compute any derived values if necessary (like averages, totals, percentages).
3. Return a JSON ONLY, in this format:

{
  "datasetKey": "employeesByGender | employeesByAgeGroup | employeesByDepartment | avgSalaryByDepartment",
  "chartType": "bar | pie | line",
  "labels": ["label1", "label2", "..."],        // x-axis or pie labels
  "values": [number1, number2, ...],           // y-axis or pie values
  "reason": "short explanation of choice"
}

Do not include any extra text, code blocks, or explanations. Only return JSON.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  });

  const text = response.text;
  console.log("AI Response Text:", text);
  if (text) {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return NextResponse.json(parsed);
    }

    return NextResponse.json({ raw: text });
  }
  return NextResponse.json({ error: "AI response text is undefined." });
}
