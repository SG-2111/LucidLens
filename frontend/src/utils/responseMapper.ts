import type { AnalysisResult } from "./analysisEngine";

export function mapSarvamResponse(
  response: any,
  text: string,
  url?: string
): AnalysisResult {

  const analysis = response.analysis || response;

  return {
    title: analysis.title || "Untitled Analysis",

    publisher: analysis.publisher || "User Submitted Content",

    score: Math.max(10, analysis.score ?? 50),

    url,

    biasScore: analysis.biasScore || {
      left: 0,
      neutral: 100,
      right: 0
    },

    emotionalTone: analysis.emotionalTone || {
      score: 0,
      label: "Neutral",
      description: "No emotional manipulation detected."
    },

    contextGapScore: analysis.contextGapScore ?? 0,

    fullText: text,

    highlights: analysis.highlights || [],

    contextGaps: analysis.contextGaps || [],

    sourceProfile: analysis.sourceProfile || {
      name: "User Submitted Content",
      domain: "Unknown",
      reliabilityTier: "Mixed",
      politicalSpectrum: "Not available",
      ownership: "Not available",
      domainAge: "Not available",
      factCheckRecord: "Generated from AI analysis."
    }
  };
}