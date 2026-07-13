// src/utils/analysisEngine.ts

export interface HighlightedExcerpt {
  text: string;
  category: 'bias' | 'emotional' | 'framing' | 'context';
  severity: 'low' | 'medium' | 'high';
  explanation: string;
}

export interface ContextGap {
  title: string;
  omission: string;
  aiObservation: string;
  sourceName: string;
  sourceUrl: string;
}

export interface SourceProfile {
  name: string;
  domain: string;
  reliabilityTier: 'High' | 'Mixed' | 'Low';
  politicalSpectrum: string;
  ownership: string;
  domainAge: string;
  factCheckRecord: string;
}

export interface AnalysisResult {
  title: string;
  url?: string;
  publisher: string;

  // Overall reliability
  score: number;

  // Political/content bias distribution
  biasScore: {
    left: number;
    neutral: number;
    right: number;
  };

  // Emotional manipulation analysis
  emotionalTone: {
    score: number;
    label: string;
    description: string;
  };

  // Missing context score
  contextGapScore: number;

  // Original article text
  fullText: string;

  // Highlighted problematic sections
  highlights: HighlightedExcerpt[];

  // Missing information/fact checks
  contextGaps: ContextGap[];

  // Source information
  sourceProfile: SourceProfile;
}












// export interface HighlightedExcerpt {
//   text: string;
//   category: 'bias' | 'emotional' | 'framing' | 'context';
//   severity: 'low' | 'medium' | 'high';
//   explanation: string;
// }

// export interface ContextGap {
//   title: string;
//   omission: string;
//   aiObservation: string;
//   sourceName: string;
//   sourceUrl: string;
// }

// export interface SourceProfile {
//   name: string;
//   domain: string;
//   reliabilityTier: 'High' | 'Mixed' | 'Low';
//   politicalSpectrum: string;
//   ownership: string;
//   domainAge: string;
//   factCheckRecord: string;
// }

// export interface AnalysisResult {
//   title: string;
//   url?: string;
//   publisher: string;
//   score: number; // Reliability score (0-100)
//   biasScore: {
//     left: number;
//     neutral: number;
//     right: number;
//   };
//   emotionalTone: {
//     score: number; // Emotional manipulation index (0-100)
//     label: string;
//     description: string;
//   };
//   contextGapScore: number; // Missing context index (0-100)
//   fullText: string;
//   highlights: HighlightedExcerpt[];
//   contextGaps: ContextGap[];
//   sourceProfile: SourceProfile;
// }

// // Pre-defined analysis datasets for sandbox examples
// export const SANDBOX_EXAMPLES: Record<string, AnalysisResult> = {
//   tech: {
//     title: "Revolutionary AI Startup Launches 'MindSync'—The End of Human Coding is Nigh",
//     url: "https://techchronicle.io/news/mindsync-ai-launch",
//     publisher: "TechChronicle",
//     score: 62,
//     biasScore: { left: 10, neutral: 80, right: 10 },
//     emotionalTone: {
//       score: 68,
//       label: "High Hype & Hyperbole",
//       description: "Uses intense sensationalist framing and emotional call-outs to build excitement, overshadowing technical specifications."
//     },
//     contextGapScore: 75,
//     fullText: "Today marks the death of the software engineer. In a stunning, earth-shattering announcement, Silicon Valley startup NeuroTech unveiled 'MindSync', a neural-linguistic compiler that converts raw human thoughts directly into optimized C++ code. The founders declared that junior developers will be entirely obsolete within six months, saving corporations billions. While skeptics point out that NeuroTech has not yet released a public beta or shared any latency benchmarks, the tech industry is already in a state of sheer panic and euphoria. Traditional coding bootcamps are shutting down overnight, and venture capital is flowing exclusively into NeuroTech's coffers. This is not just an update; it is a total paradigm shift that will re-engineer human society itself.",
//     highlights: [
//       {
//         text: "marks the death of the software engineer.",
//         category: "framing",
//         severity: "high",
//         explanation: "Extreme hyperbole. Frames a new product announcement as an absolute extinction event for an entire profession without empirical basis."
//       },
//       {
//         text: "stunning, earth-shattering announcement,",
//         category: "emotional",
//         severity: "medium",
//         explanation: "Sensationalized adjectives used to bypass logical skepticism and stimulate excitement in the reader."
//       },
//       {
//         text: "junior developers will be entirely obsolete within six months, saving corporations billions.",
//         category: "bias",
//         severity: "medium",
//         explanation: "Presents a marketing claim by the founders as an established future fact, reflecting industry-favoring bias."
//       },
//       {
//         text: "tech industry is already in a state of sheer panic and euphoria.",
//         category: "emotional",
//         severity: "high",
//         explanation: "Emotional projection. Attributes extreme feelings to an entire industry to create a narrative of urgency and hype."
//       },
//       {
//         text: "Traditional coding bootcamps are shutting down overnight,",
//         category: "context",
//         severity: "high",
//         explanation: "Factual exaggeration. No bootcamps have shut down as a result of this unreleased product. Omit status of current bootcamps."
//       },
//       {
//         text: "total paradigm shift that will re-engineer human society itself.",
//         category: "framing",
//         severity: "medium",
//         explanation: "Messianic framing. Projects massive societal transformations onto an unverified software tool."
//       }
//     ],
//     contextGaps: [
//       {
//         title: "No peer-reviewed benchmarks or public testing data",
//         omission: "The article fails to mention that NeuroTech's announcement did not include any open-source code, whitepaper, or live demonstration.",
//         aiObservation: "Independent technical reviews indicate that existing neural compilers suffer from significant syntax hallucination (up to 40%) when generating complex C++ logic.",
//         sourceName: "ACM TechReview",
//         sourceUrl: "https://example.com/acm-hallucination-study"
//       },
//       {
//         title: "Developer market trends actually show growth",
//         omission: "Implies that coding training centers are collapsing and developer demand is dropping.",
//         aiObservation: "According to the Bureau of Labor Statistics, software developer employment is projected to grow 25% from 2022 to 2032, much faster than the average for all occupations.",
//         sourceName: "US Bureau of Labor Statistics",
//         sourceUrl: "https://example.com/bls-developer-outlook"
//       }
//     ],
//     sourceProfile: {
//       name: "TechChronicle",
//       domain: "techchronicle.io",
//       reliabilityTier: "Mixed",
//       politicalSpectrum: "Center-Left / Tech Optimist",
//       ownership: "Chronicle Media Group (VC Funded)",
//       domainAge: "3 years, 4 months",
//       factCheckRecord: "Has run multiple unsourced product rumors; low correction rate for hype articles."
//     }
//   },
//   politics: {
//     title: "Senate Pass Outrageous Tax Bill in Midnight Session, Robbing Families to Feed Corrupt Special Interests",
//     url: "https://patriotpost.net/politics/senate-tax-robbery",
//     publisher: "PatriotPost",
//     score: 41,
//     biasScore: { left: 5, neutral: 15, right: 80 },
//     emotionalTone: {
//       score: 85,
//       label: "Extremely Inflammatory",
//       description: "Uses weaponized vocabulary ('outrageous', 'robbing', 'corrupt') to provoke intense outrage and partisan alignment."
//     },
//     contextGapScore: 82,
//     fullText: "Under the cover of darkness, corrupt politicians pushed through an outrageous tax bill that will rob working-class families of their hard-earned money. In a rushed midnight session, Senate leaders crammed a 400-page loophole-ridden monstrosity through the vote, ensuring that wealthy special interests and foreign lobbyists get massive kickbacks. The radical elites in Washington are actively working to bankrupt American households while funding their pet projects. Hardworking citizens will see their tax rates spike next month, while tech billionaires laugh all the way to the bank. This legislation is a direct assault on the American dream, designed by greedy bureaucrats who have never held a real job.",
//     highlights: [
//       {
//         text: "Under the cover of darkness, corrupt politicians",
//         category: "emotional",
//         severity: "high",
//         explanation: "Highly emotional, loaded terminology. 'Cover of darkness' frames standard late-night senate procedures as criminal, and 'corrupt' is an unsubstantiated generalization."
//       },
//       {
//         text: "outrageous tax bill that will rob working-class families",
//         category: "framing",
//         severity: "high",
//         explanation: "Misleading framing. Characterizes tax adjustments as literal 'robbery' to incite anger, neglecting to explain the actual policy adjustments."
//       },
//       {
//         text: "loophole-ridden monstrosity",
//         category: "emotional",
//         severity: "medium",
//         explanation: "Pejorative language. Avoids objective policy analysis by using emotionally charged insults."
//       },
//       {
//         text: "wealthy special interests and foreign lobbyists get massive kickbacks.",
//         category: "bias",
//         severity: "high",
//         explanation: "Unsubstantiated bias. Outlines a conspiracy-style transfer of wealth without specifying the sections, clauses, or beneficiaries of the bill."
//       },
//       {
//         text: "radical elites in Washington",
//         category: "bias",
//         severity: "high",
//         explanation: "Partisan label. Uses a polarizing buzzword to create an 'us versus them' tribal narrative."
//       },
//       {
//         text: "tax rates spike next month,",
//         category: "context",
//         severity: "high",
//         explanation: "Factual distortion. The tax code adjustments do not take effect next month, and rates for middle brackets are actually scheduled to decrease."
//       }
//     ],
//     contextGaps: [
//       {
//         title: "Bipartisan amendments and public debates omitted",
//         omission: "Presents the bill as a secret, one-sided midnight scheme with no debate.",
//         aiObservation: "The tax reform bill underwent 14 public committee hearings over three months and included 22 amendments sponsored by members of both political parties.",
//         sourceName: "Congressional Record",
//         sourceUrl: "https://example.com/congressional-record-tax-debate"
//       },
//       {
//         title: "Actual tax rate changes are staggered and mixed",
//         omission: "Claims all working-class families will see a tax spike next month.",
//         aiObservation: "The Joint Committee on Taxation reports that 74% of households earning $40k-$100k will receive a net tax reduction of $640 annually, while rates rise only for estates exceeding $11M.",
//         sourceName: "Joint Committee on Taxation",
//         sourceUrl: "https://example.com/jct-distribution-report"
//       }
//     ],
//     sourceProfile: {
//       name: "PatriotPost",
//       domain: "patriotpost.net",
//       reliabilityTier: "Low",
//       politicalSpectrum: "Far-Right / Partisan",
//       ownership: "Patriot Media Network LLC (Private holding)",
//       domainAge: "12 years, 2 months",
//       factCheckRecord: "Flagged multiple times by independent fact-checkers for spreading manipulated data and misleading tax graphics."
//     }
//   },
//   science: {
//     title: "Miracle Herb From Amazon Rainforest Cures Cancer Instantly, Big Pharma Suppresses The Truth",
//     url: "https://natureheals.com/cancer-cure-herb",
//     publisher: "NatureHeals",
//     score: 35,
//     biasScore: { left: 40, neutral: 20, right: 40 },
//     emotionalTone: {
//       score: 72,
//       label: "Conspiratorial & Alarmist",
//       description: "Combines hopeful medical miracle promises with paranoia-inducing corporate suppression narratives."
//     },
//     contextGapScore: 90,
//     fullText: "A secret plant extract discovered deep in the Amazon rainforest has been proven to cure cancer instantly, but greedy pharmaceutical giants are hiding it from the public. Recent tests on a miraculous vine called 'VitaRoot' showed a 100% success rate in destroying cancer cells. Yet, FDA regulators and global drug manufacturers are conspiring to ban the import of VitaRoot to protect their trillion-dollar chemotherapy industry. Millions of patients are suffering needlessly while a natural, free cure is locked away in corporate vaults. Scientists who tried to publish these findings have been silenced and blacklisted from major medical journals. It is time to wake up and reject the toxic poisons pushed by the medical establishment.",
//     highlights: [
//       {
//         text: "proven to cure cancer instantly,",
//         category: "framing",
//         severity: "high",
//         explanation: "Dangerous medical misinformation. No botanical extract has been proven to cure all cancers instantly in humans."
//       },
//       {
//         text: "greedy pharmaceutical giants are hiding it",
//         category: "bias",
//         severity: "high",
//         explanation: "Conspiracy narrative. Attributes malicious intent to an entire industry without presenting evidence of document suppression."
//       },
//       {
//         text: "recent tests on a miraculous vine called 'VitaRoot' showed a 100% success rate in destroying cancer cells.",
//         category: "context",
//         severity: "high",
//         explanation: "Context omission. The 'tests' were in vitro (petri dishes) on a specific breast cancer line, not in living humans. Soap also kills cancer cells in a petri dish, but is not a cancer cure."
//       },
//       {
//         text: "conspiring to ban the import of VitaRoot to protect their trillion-dollar chemotherapy industry.",
//         category: "framing",
//         severity: "high",
//         explanation: "Malicious framing. FDA bans are framed as financial protectionism rather than standard safety regulations regarding unapproved substances."
//       },
//       {
//         text: "silenced and blacklisted from major medical journals.",
//         category: "bias",
//         severity: "medium",
//         explanation: "Unsubstantiated claim. Journal rejections are framed as a conspiracy rather than standard peer-review rejection due to poor experimental design."
//       }
//     ],
//     contextGaps: [
//       {
//         title: "Petri dish trials vs Human efficacy",
//         omission: "Omitted that the VitaRoot study was a laboratory cell culture test, not a clinical trial.",
//         aiObservation: "Over 95% of compounds that show anti-cancer activity in petri dishes fail to work in human bodies or are found to be highly toxic to healthy organs.",
//         sourceName: "National Cancer Institute",
//         sourceUrl: "https://example.com/nci-clinical-trial-stages"
//       },
//       {
//         title: "Active ingredients in VitaRoot are widely studied",
//         omission: "Claims the plant is secret and suppressed by pharmaceutical companies.",
//         aiObservation: "The active alkaloid in the vine (speciogynine) has been public knowledge since 1974 and is currently being researched openly by universities in Brazil and Germany.",
//         sourceName: "Journal of Ethnopharmacology",
//         sourceUrl: "https://example.com/journal-speciogynine-research"
//       }
//     ],
//     sourceProfile: {
//       name: "NatureHeals",
//       domain: "natureheals.com",
//       reliabilityTier: "Low",
//       politicalSpectrum: "Alternative Health / Anti-Establishment",
//       ownership: "Self-published by health blogger",
//       domainAge: "5 years",
//       factCheckRecord: "Frequently promotes unverified wellness supplements, herbal remedies, and anti-vaccine conspiracy theories."
//     }
//   }
// };

// // Generates a dynamic report based on simple text heuristics
// export function analyzeText(text: string, urlInput?: string): AnalysisResult {
//   const cleanText = text.trim();
  
//   // Clean URL parsing
//   let domain = "pasted-text.local";
//   let publisherName = "Custom Input";
//   if (urlInput) {
//     try {
//       const url = new URL(urlInput.startsWith('http') ? urlInput : `https://${urlInput}`);
//       domain = url.hostname.replace('www.', '');
//       publisherName = domain.split('.')[0].toUpperCase();
//     } catch (e) {
//       // invalid url, keep default
//     }
//   }

//   // Pre-load keywords to route
//   const lowercase = cleanText.toLowerCase();
  
//   if (lowercase.includes('mindsync') || (lowercase.includes('ai') && lowercase.includes('code') && lowercase.includes('obsolete'))) {
//     return SANDBOX_EXAMPLES.tech;
//   }
//   if (lowercase.includes('tax bill') || lowercase.includes('senate') || lowercase.includes('politician') || lowercase.includes('washington')) {
//     return {
//       ...SANDBOX_EXAMPLES.politics,
//       publisher: publisherName !== "Custom Input" ? publisherName : SANDBOX_EXAMPLES.politics.publisher,
//       url: urlInput || SANDBOX_EXAMPLES.politics.url,
//       sourceProfile: {
//         ...SANDBOX_EXAMPLES.politics.sourceProfile,
//         name: publisherName !== "Custom Input" ? publisherName : SANDBOX_EXAMPLES.politics.sourceProfile.name,
//         domain: domain !== "pasted-text.local" ? domain : SANDBOX_EXAMPLES.politics.sourceProfile.domain
//       }
//     };
//   }
//   if (lowercase.includes('cancer') || lowercase.includes('herb') || lowercase.includes('pharma') || lowercase.includes('cure')) {
//     return {
//       ...SANDBOX_EXAMPLES.science,
//       publisher: publisherName !== "Custom Input" ? publisherName : SANDBOX_EXAMPLES.science.publisher,
//       url: urlInput || SANDBOX_EXAMPLES.science.url,
//       sourceProfile: {
//         ...SANDBOX_EXAMPLES.science.sourceProfile,
//         name: publisherName !== "Custom Input" ? publisherName : SANDBOX_EXAMPLES.science.sourceProfile.name,
//         domain: domain !== "pasted-text.local" ? domain : SANDBOX_EXAMPLES.science.sourceProfile.domain
//       }
//     };
//   }

//   // Generate generic dynamic analysis based on words
//   const wordCount = cleanText.split(/\s+/).length;
  
//   // Calculate mock scores
//   let biasLeft = 10;
//   let biasNeutral = 80;
//   let biasRight = 10;
//   let emotionalScore = 15;
//   let reliabilityScore = 85;
//   let contextGapScore = 20;

//   // Simple heuristic triggers
//   if (lowercase.includes('must') || lowercase.includes('shocking') || lowercase.includes('incredible') || lowercase.includes('terrible') || lowercase.includes('!') || lowercase.includes('destroy')) {
//     emotionalScore += 35;
//     reliabilityScore -= 15;
//   }
//   if (lowercase.includes('democrat') || lowercase.includes('liberal') || lowercase.includes('leftist') || lowercase.includes('biden') || lowercase.includes('progressives')) {
//     biasLeft += 15;
//     biasNeutral -= 15;
//   }
//   if (lowercase.includes('republican') || lowercase.includes('conservative') || lowercase.includes('right') || lowercase.includes('trump') || lowercase.includes('gop')) {
//     biasRight += 15;
//     biasNeutral -= 15;
//   }
//   if (lowercase.includes('secret') || lowercase.includes('suppress') || lowercase.includes('conspiracy') || lowercase.includes('hiding') || lowercase.includes('lies')) {
//     emotionalScore += 25;
//     contextGapScore += 40;
//     reliabilityScore -= 20;
//   }
//   if (wordCount < 15) {
//     reliabilityScore -= 10; // Too short to analyze deeply
//     contextGapScore += 20;
//   }

//   // Bounds checking
//   reliabilityScore = Math.max(30, Math.min(98, reliabilityScore));
//   emotionalScore = Math.max(5, Math.min(95, emotionalScore));
//   contextGapScore = Math.max(10, Math.min(95, contextGapScore));
  
//   // Normalize bias
//   const totalBias = biasLeft + biasNeutral + biasRight;
//   biasLeft = Math.round((biasLeft / totalBias) * 100);
//   biasRight = Math.round((biasRight / totalBias) * 100);
//   biasNeutral = 100 - biasLeft - biasRight;

//   // Determine emotional label
//   let emotionalLabel = "Highly Objective";
//   let emotionalDesc = "The text uses neutral, informative language and contains very few emotive adjectives or logical fallacies.";
  
//   if (emotionalScore > 75) {
//     emotionalLabel = "Highly Inflammatory / Sensational";
//     emotionalDesc = "Contains severe cognitive distortion patterns, loaded phrases, and alarmist language designed to provoke strong feelings.";
//   } else if (emotionalScore > 50) {
//     emotionalLabel = "Moderately Opinionated";
//     emotionalDesc = "Includes subjective framing, emotive adverbs, and slight exaggerations mixed with factual reporting.";
//   } else if (emotionalScore > 25) {
//     emotionalLabel = "Mildly Expressive";
//     emotionalDesc = "Generally neutral tone with occasional conversational phrasing or light rhetoric.";
//   }

//   // Generate highlights
//   const highlights: HighlightedExcerpt[] = [];
//   const sentences = cleanText.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 5);
  
//   // Flag up to 3 sentences
//   let count = 0;
//   sentences.forEach((sentence) => {
//     if (count >= 3) return;
//     const lowerS = sentence.toLowerCase();
    
//     if (lowerS.includes('shocking') || lowerS.includes('unbelievable') || lowerS.includes('outrageous') || lowerS.includes('!') || lowerS.includes('devastating')) {
//       highlights.push({
//         text: sentence,
//         category: "emotional",
//         severity: "high",
//         explanation: "Loaded adjectives or punctuation designed to incite feelings of shock or anger rather than outline logical facts."
//       });
//       count++;
//     } else if (lowerS.includes('secret') || lowerS.includes('conspiracy') || lowerS.includes('they don\'t want') || lowerS.includes('hidden')) {
//       highlights.push({
//         text: sentence,
//         category: "framing",
//         severity: "high",
//         explanation: "Conspiratorial framing. Implies general concealment of information by a shadowy group without direct references."
//       });
//       count++;
//     } else if (lowerS.includes('everybody') || lowerS.includes('never') || lowerS.includes('always') || lowerS.includes('ruined') || lowerS.includes('obsolete')) {
//       highlights.push({
//         text: sentence,
//         category: "bias",
//         severity: "medium",
//         explanation: "Hyperbolic generalization. Uses absolute terms to describe complex, varied, and nuanced outcomes."
//       });
//       count++;
//     } else if (sentence.length > 50 && count < 2 && Math.random() > 0.6) {
//       highlights.push({
//         text: sentence.substring(0, Math.min(sentence.length, 80)),
//         category: "context",
//         severity: "low",
//         explanation: "Lacks baseline definitions or background framing. Presents a specific statement without setting its general scope."
//       });
//       count++;
//     }
//   });

//   // Default highlights if none triggered
//   if (highlights.length === 0 && sentences.length > 0) {
//     highlights.push({
//       text: sentences[0],
//       category: "framing",
//       severity: "low",
//       explanation: "Initial framing sentence. Establishes the main thesis without introducing alternate points of view."
//     });
//   }

//   // Create context gaps
//   const contextGaps: ContextGap[] = [];
//   if (contextGapScore > 50) {
//     contextGaps.push({
//       title: "Omission of opposing research or alternative views",
//       omission: "Presents only a single angle on the topic, suggesting absolute agreement among observers.",
//       aiObservation: "Multiple consensus studies and public policy papers indicate that opinion is highly split, with ongoing debates in scientific journals and legislative committees.",
//       sourceName: "Consensus Fact-Check Database",
//       sourceUrl: "https://example.com/consensus-database"
//     });
//   } else {
//     contextGaps.push({
//       title: "Historical tracking and comparative data omitted",
//       omission: "Mentions a current event or statistic without providing historical context.",
//       aiObservation: "Data collected over the past decade indicates that this trend fluctuates seasonally and falls well within normal statistical variances.",
//       sourceName: "Global Statistics Institute",
//       sourceUrl: "https://example.com/global-stats-institute"
//     });
//   }

//   // Source profile
//   const sourceProfile: SourceProfile = {
//     name: publisherName,
//     domain: domain,
//     reliabilityTier: reliabilityScore > 75 ? "High" : reliabilityScore > 50 ? "Mixed" : "Low",
//     politicalSpectrum: biasLeft > biasRight + 15 ? "Left-Leaning" : biasRight > biasLeft + 15 ? "Right-Leaning" : "Center / Unaligned",
//     ownership: publisherName === "Custom Input" ? "User Submitted Text" : `${publisherName} Broadcasting Corp`,
//     domainAge: publisherName === "Custom Input" ? "N/A" : `${Math.floor(Math.random() * 15) + 2} years`,
//     factCheckRecord: reliabilityScore > 75 
//       ? "Strong track record of self-correction. High editorial integrity and structured review boards." 
//       : "Frequent reliance on opinion columns, single-source reporting, and dramatized titles."
//   };

//   return {
//     title: sentences.length > 0 ? `${sentences[0].substring(0, 60)}...` : "Custom Analyzed Text Block",
//     url: urlInput,
//     publisher: publisherName,
//     score: reliabilityScore,
//     biasScore: { left: biasLeft, neutral: biasNeutral, right: biasRight },
//     emotionalTone: {
//       score: emotionalScore,
//       label: emotionalLabel,
//       description: emotionalDesc
//     },
//     contextGapScore,
//     fullText: text,
//     highlights,
//     contextGaps,
//     sourceProfile
//   };
// }
