import { supabase } from '../lib/supabase';

const extractJsonPayload = (text) => {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch (_) {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start !== -1 && end !== -1 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1));
      } catch (e) {
        throw new Error("Model response contained truncated JSON.");
      }
    }
    throw new Error("Model response was not valid JSON.");
  }
};

export const analyzeEntry = async (entry) => {
  try {
    // Invoke function
    const { data: result, error: funcError } = await supabase.functions.invoke('analyze-entry', {
      body: { entry }
    });

    if (funcError) {
      console.error("Supabase Function Error:", funcError);
      throw new Error(funcError.message);
    }

    const responseText = result?.choices?.[0]?.message?.content;
    if (!responseText) throw new Error("Empty response from AI");

    const data = extractJsonPayload(responseText);

    return {
      emotion: data.emotion || 'Uncertain',
      thinkingTrap: data.thinkingTrap || null,
      trapExplanation: data.trapExplanation || null,
      response: {
        title: data.response?.title || 'Check-in Complete',
        body: data.response?.body || 'Thank you for tracking your mood.',
        actionLabel: data.response?.actionLabel || 'Continue',
        type: data.response?.type || 'reflection'
      }
    };

  } catch (error) {
    console.error("AI Analysis Error:", error);
    
    // Check if the error is a 401 specifically
    const isAuthError = error.message?.includes('401') || error.message?.toLowerCase().includes('unauthorized');

    return {
      emotion: "Backend Connection",
      response: {
        title: isAuthError ? "Authentication Issue" : "Aura is resting",
        body: isAuthError 
          ? "The security check failed (401). Please try redeploying your function with the --no-verify-jwt flag for a quick fix."
          : `We hit a snag: ${error.message}. Please check your internet and try again.`,
        actionLabel: "Try Again",
        type: "nav"
      }
    };
  }
};
