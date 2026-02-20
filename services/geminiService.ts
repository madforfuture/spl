import { GoogleGenAI } from "@google/genai";
import { Team } from "../types";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
const ai = new GoogleGenAI({ apiKey });

export const analyzeTeam = async (team: Team): Promise<string> => {
  if (!apiKey) return "API Key not configured. Cannot perform AI analysis.";
  
  if (team.roster.length === 0) {
    return "Team roster is empty. Please buy some players first!";
  }

  const rosterDetails = team.roster.map(p => 
    `- ${p.name} (${p.category}, ${p.type}, Points: ${p.points})`
  ).join('\n');

  const prompt = `
    You are a professional cricket analyst for the IPL.
    Analyze the following team roster based on their balance (Batters vs Bowlers), Foreign vs Indian composition, and overall star power.
    
    Team Name: ${team.name}
    Budget Remaining: ₹${team.budget} Lakhs
    
    Roster:
    ${rosterDetails}
    
    Please provide a concise analysis in the following format:
    **Strengths:** [Bulleted list]
    **Weaknesses:** [Bulleted list]
    **Overall Rating:** [X/10]
    **Strategic Advice:** [Short paragraph]
    
    Keep it fun and sporty.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Could not generate analysis.";
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return "Failed to contact the AI scout. Please try again later.";
  }
};