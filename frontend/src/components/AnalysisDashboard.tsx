import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, ShieldAlert, Sparkles, Scale, Info, Award, AlertTriangle, CheckCircle } from 'lucide-react';
import type { AnalysisResult, HighlightedExcerpt } from '../utils/analysisEngine';
import './AnalysisDashboard.css';

interface AnalysisDashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, onReset }) => {
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightedExcerpt | null>(null);
  const [hoveredHighlight, setHoveredHighlight] = useState<HighlightedExcerpt | null>(null);

  // Render score indicator color
  const getScoreColorClass = (score: number) => {
    if (score >= 75) return 'score-high';
    if (score >= 50) return 'score-mixed';
    return 'score-low';
  };

  // Helper to split text by highlighted segments and render them interactively
  const renderHighlightedText = () => {
    let text = result.fullText;
    const highlights = result.highlights;

    if (highlights.length === 0) return <p>{text}</p>;

    // Sort highlights by length descending to avoid replacing substrings inside larger strings first
    const sortedHighlights = [...highlights].sort((a, b) => b.text.length - a.text.length);

    // We will break down the text into segments.
    // To do this robustly without regex overlap bugs, we find the positions of all highlights in the text.
    interface TextSegment {
      text: string;
      highlight?: HighlightedExcerpt;
      index: number;
    }

    let segments: TextSegment[] = [];
    let remainingText = text;
    let currentIdx = 0;

    // Build segments by finding the next highlight occurrence
    while (remainingText.length > 0) {
      let earliestMatchIdx = -1;
      let selectedH: HighlightedExcerpt | undefined = undefined;

      for (const h of sortedHighlights) {
        const idx = remainingText.indexOf(h.text);
        if (idx !== -1 && (earliestMatchIdx === -1 || idx < earliestMatchIdx)) {
          earliestMatchIdx = idx;
          selectedH = h;
        }
      }

      if (earliestMatchIdx === -1 || !selectedH) {
        // No more highlights found
        segments.push({ text: remainingText, index: currentIdx++ });
        break;
      }

      // Add text before match
      if (earliestMatchIdx > 0) {
        segments.push({ text: remainingText.substring(0, earliestMatchIdx), index: currentIdx++ });
      }

      // Add match segment
      segments.push({
        text: selectedH.text,
        highlight: selectedH,
        index: currentIdx++
      });

      // Update remaining text
      remainingText = remainingText.substring(earliestMatchIdx + selectedH.text.length);
    }

    return (
      <div className="article-reader-body">
        <p>
          {segments.map((seg) => {
            if (!seg.highlight) {
              return <span key={seg.index}>{seg.text}</span>;
            }

            const h = seg.highlight;
            const isSelected = selectedHighlight?.text === h.text;
            const isHovered = hoveredHighlight?.text === h.text;
            
            return (
              <span
                key={seg.index}
                className={`highlight-span highlight-${h.category} severity-${h.severity} ${isSelected ? 'active' : ''} ${isHovered ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredHighlight(h)}
                onMouseLeave={() => setHoveredHighlight(null)}
                onClick={() => setSelectedHighlight(isSelected ? null : h)}
              >
                {seg.text}
                
                {/* Floating Tooltip on Hover */}
                {(isHovered || isSelected) && (
                  <span className="highlight-tooltip animate-fade-in">
                    <span className="tooltip-header">
                      <span className={`tooltip-category-badge cat-${h.category}`}>
                        {h.category === 'bias' && 'Partisan Bias'}
                        {h.category === 'emotional' && 'Emotional Appeal'}
                        {h.category === 'framing' && 'Misleading Framing'}
                        {h.category === 'context' && 'Missing Context'}
                      </span>
                      <span className={`tooltip-severity-badge sev-${h.severity}`}>
                        {h.severity} severity
                      </span>
                    </span>
                    <span className="tooltip-explanation">{h.explanation}</span>
                    <span className="tooltip-action-prompt">Click to lock insights</span>
                  </span>
                )}
              </span>
            );
          })}
        </p>
      </div>
    );
  };

  return (
    <div className="dashboard-wrapper container animate-fade-in">
      <div className="dot-grid"></div>

      {/* Top Bar */}
      <div className="dashboard-top-nav">
        <button className="btn btn-secondary back-btn" onClick={onReset}>
          <ArrowLeft size={16} />
          Back to Analyzer
        </button>
        
        <div className="source-meta">
          <span className="publisher-tag">{result.publisher}</span>
          {result.url && (
            <a href={result.url} target="_blank" rel="noopener noreferrer" className="article-url-link">
              Original Article <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>

      {/* Hero Headline & Integrity Score */}
      <div className="dashboard-hero">
        <div className="hero-main-content">
          <h1 className="article-title">{result.title}</h1>
          <div className="headline-badge-row">
            <span className="badge-tag">Scanned by LucidLens AI</span>
            <span className="badge-tag tag-date">Real-time Check</span>
          </div>
        </div>

        <div className={`reliability-card ${getScoreColorClass(result.score)}`}>
          <div className="score-ring-wrapper">
            <span className="score-number">{result.score}</span>
            <span className="score-max">/100</span>
          </div>
          <div className="score-label-wrapper">
            <h3>Reliability Index</h3>
            <p>
              {result.score >= 75 ? 'Trustworthy Reporting' : result.score >= 50 ? 'Mixed Credibility' : 'Low Factual Reliability'}
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Metric Cards */}
      <div className="metrics-grid">
        {/* Bias Spectrum */}
        <div className="metric-card card">
          <div className="metric-header">
            <div className="metric-icon-box">
              <Scale size={18} />
            </div>
            <h4>Bias Spectrum</h4>
          </div>
          <div className="bias-chart-wrapper">
            <div className="bias-labels">
              <span className="bias-lbl">Left ({result.biasScore.left}%)</span>
              <span className="bias-lbl">Neutral ({result.biasScore.neutral}%)</span>
              <span className="bias-lbl">Right ({result.biasScore.right}%)</span>
            </div>
            <div className="bias-slider-track">
              <div 
                className="bias-slider-indicator" 
                style={{ 
                  left: `calc(${result.biasScore.right - result.biasScore.left + 50}% - 8px)` 
                }}
              ></div>
            </div>
            <p className="metric-desc">
              {result.biasScore.neutral >= 60 
                ? "This article maintains a highly balanced and politically neutral framing."
                : `Shows political tilt, leaning toward the ${result.biasScore.left > result.biasScore.right ? 'left-wing' : 'right-wing'} spectrum.`}
            </p>
          </div>
        </div>

        {/* Emotional Manipulation Index */}
        <div className="metric-card card">
          <div className="metric-header">
            <div className="metric-icon-box">
              <ShieldAlert size={18} />
            </div>
            <h4>Emotional Density</h4>
          </div>
          <div className="emotional-chart-wrapper">
            <div className="progress-ring-container">
              <div className="progress-bar-linear">
                <div 
                  className={`progress-bar-fill-index ${result.emotionalTone.score > 60 ? 'warning-fill' : 'success-fill'}`} 
                  style={{ width: `${result.emotionalTone.score}%` }}
                ></div>
              </div>
              <div className="index-value-display">
                <span className="value-num">{result.emotionalTone.score}%</span>
                <span className="value-lbl">{result.emotionalTone.label}</span>
              </div>
            </div>
            <p className="metric-desc">{result.emotionalTone.description}</p>
          </div>
        </div>

        {/* Context Gaps Index */}
        <div className="metric-card card">
          <div className="metric-header">
            <div className="metric-icon-box">
              <Info size={18} />
            </div>
            <h4>Omitted Context</h4>
          </div>
          <div className="context-chart-wrapper">
            <div className="progress-bar-linear">
              <div 
                className={`progress-bar-fill-index ${result.contextGapScore > 60 ? 'warning-fill' : 'success-fill'}`} 
                style={{ width: `${result.contextGapScore}%` }}
              ></div>
            </div>
            <div className="index-value-display">
              <span className="value-num">{result.contextGapScore}%</span>
              <span className="value-lbl">
                {result.contextGapScore > 70 ? 'Severe Gaps' : result.contextGapScore > 35 ? 'Moderate Gaps' : 'High Completeness'}
              </span>
            </div>
            <p className="metric-desc">
              {result.contextGapScore > 50 
                ? "Fails to include essential background history or alternative perspectives."
                : "Provides satisfactory background citations and objective history."}
            </p>
          </div>
        </div>
      </div>

      {/* Main Layout Split */}
      <div className="dashboard-content-split">
        
        {/* Left Side: Interactive Reader */}
        <div className="reader-column">
          <div className="column-header">
            <Sparkles size={16} className="spark-primary" />
            <h3>Interactive Reader Mode</h3>
          </div>
          <div className="reader-card card">
            <div className="reader-instructions">
              Hover over colored highlights to inspect bias, omissions, or emotional framing. Click a highlight to lock it.
            </div>
            {renderHighlightedText()}
          </div>

          {/* Selected Highlight Insight Panel */}
          {selectedHighlight && (
            <div className="selected-insight-panel animate-fade-in">
              <div className="insight-card-header">
                <AlertTriangle size={18} className="warn-icon" />
                <h4>Insight Lock: {selectedHighlight.category.toUpperCase()}</h4>
                <button 
                  className="close-insight-btn" 
                  onClick={() => setSelectedHighlight(null)}
                >
                  Clear Selection
                </button>
              </div>
              <p className="insight-sentence">"{selectedHighlight.text}"</p>
              <div className="insight-explanation-body">
                <h5>Analyzer Explanation</h5>
                <p>{selectedHighlight.explanation}</p>
                <div className="insight-severity-badge">
                  Severity Rank: <span className="sev-text">{selectedHighlight.severity.toUpperCase()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Context Gaps & Publisher Pedigree */}
        <div className="details-column">
          {/* Section: Context Gaps */}
          <div className="column-header">
            <Info size={16} />
            <h3>Omitted Facts & Context Gaps</h3>
          </div>

          <div className="gaps-list">
            {result.contextGaps.map((gap, index) => (
              <div key={index} className="gap-card card">
                <div className="gap-card-title-row">
                  <span className="gap-marker">Fact Check #{index + 1}</span>
                  <h4>{gap.title}</h4>
                </div>
                
                <div className="gap-detail-section">
                  <div className="gap-detail-block block-omission">
                    <h5>Omission in Article</h5>
                    <p>{gap.omission}</p>
                  </div>
                  <div className="gap-detail-block block-fact">
                    <div className="fact-title-wrapper">
                      <CheckCircle size={14} className="fact-icon" />
                      <h5>AI Observation</h5>
                    </div>
                    <p>{gap.aiObservation}</p>
                  </div>
                </div>

                <div className="gap-source-citation">
                  <span>Source Verification:</span>
                  <a href={gap.sourceUrl} target="_blank" rel="noopener noreferrer" className="citation-btn">
                    {gap.sourceName}
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Section: Source Pedigree */}
          <div className="column-header">
            <Award size={16} />
            <h3>Source Credentials & Registry</h3>
          </div>

          <div className="pedigree-card card">
            <div className="pedigree-header-row">
              <div className="pedigree-logo">
                {result.publisher.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h4>{result.sourceProfile.name}</h4>
                <p className="domain-text">{result.sourceProfile.domain}</p>
              </div>
              <span className={`tier-badge tier-${result.sourceProfile.reliabilityTier.toLowerCase()}`}>
                {result.sourceProfile.reliabilityTier} Reliability Tier
              </span>
            </div>

            <div className="pedigree-details-grid">
              <div className="pedigree-field">
                <span className="field-lbl">Political Spectrum</span>
                <span className="field-val">{result.sourceProfile.politicalSpectrum}</span>
              </div>
              <div className="pedigree-field">
                <span className="field-lbl">Ownership Registry</span>
                <span className="field-val">{result.sourceProfile.ownership}</span>
              </div>
              <div className="pedigree-field">
                <span className="field-lbl">Domain Age</span>
                <span className="field-val">{result.sourceProfile.domainAge}</span>
              </div>
              <div className="pedigree-field">
                <span className="field-lbl">Verification Log</span>
                <span className="field-val truncate-pedigree">{result.sourceProfile.factCheckRecord}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
