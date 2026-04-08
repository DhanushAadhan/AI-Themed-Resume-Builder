import { GoogleGenerativeAI } from '@google/generative-ai';

export const enhanceResumeText = async (text, contextType = 'general') => {
  // Grab the key directly from the browser so the user doesn't have to deal with complex config files.
  const apiKey = localStorage.getItem('gemini_api_key');
  
  if (!apiKey || apiKey.trim() === '') {
    throw new Error("Please paste your Gemini API Key into the 'AI Settings' box on the left side of the Editor first!");
  }

  const genAI = new GoogleGenerativeAI(apiKey.trim());

  if (!text || text.trim() === '') {
    throw new Error("There is no text to enhance. Please write a few words first!");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    let prompt = "";
    if (contextType === 'bio') {
      prompt = `You are an expert executive resume writer. Rewrite the following professional bio to make it highly impactful, ATS-optimized, and professional. Use a modern, assertive tone. Do NOT invent new skills or history that isn't present in the source text. Keep it concise (2-3 sentences max). Return JUST the rewritten text, with no wrapping quotes or intro text.\n\nSource Text: "${text}"`;
    } else if (contextType === 'bullet') {
      prompt = `You are a FAANG technical recruiter. Rewrite the following job duty or project description into a powerful, results-oriented resume bullet point layout. Use strong action verbs. Quantify achievements if numbers exist in the source, otherwise focus on impact. Do NOT invent false data. Return JUST the rewritten text with no wrapping quotes. Format it cleanly.\n\nSource Text: "${text}"`;
    } else {
      prompt = `Rewrite the following text to sound highly professional and optimized for a resume.\n\nSource Text: "${text}"`;
    }

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().replace(/^"|"$/g, '').trim(); 
    
  } catch (error) {
    console.error("AI Enhancement Error:", error);
    throw new Error(`AI Request Failed: Make sure your API Key is correct.`);
  }
};
