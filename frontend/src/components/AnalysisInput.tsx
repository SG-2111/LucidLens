import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, BookOpen, AlertCircle, FileText } from 'lucide-react';
import './AnalysisInput.css';

interface AnalysisInputProps {
  onAnalyze: (text: string, url?: string) => void;
  isLoading: boolean;
}

const RUNNING_STEPS = [
  "Fetching source payload...",
  "Extracting semantic framing & syntax patterns...",
  "Checking statements against verified databases...",
  "Evaluating emotional density & cognitive load...",
  "Determining publisher credibility & domain records...",
  "Compiling final context integrity dashboard..."
];

export const AnalysisInput: React.FC<AnalysisInputProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [loadingStep, setLoadingStep] = useState(0);
  const [showExamples, setShowExamples] = useState(false);
  const [error, setError] = useState('');

  // Cycle loading status text
  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < RUNNING_STEPS.length - 1 ? prev + 1 : prev));
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  // Auto-detect if pasted text is a URL
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    setError('');

    const urlRegex = /^(https?:\/\/[^\s]+)/g;
    const match = val.trim().match(urlRegex);
    if (match) {
      setUrl(match[0]);
    } else if (val.trim().startsWith('www.') || val.trim().endsWith('.com') || val.trim().endsWith('.org') || val.trim().endsWith('.net')) {
      // rough guess if it's a URL
      setUrl(val.trim());
    } else {
      setUrl('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError('Please paste some content or a URL to analyze.');
      return;
    }
    onAnalyze(text, url);
  };

  const handleSelectExample = (type: 'tech' | 'politics' | 'science') => {
    let exampleText = "";
    let exampleUrl = "";

    if (type === 'tech') {
      exampleText = "Today marks the death of the software engineer. In a stunning, earth-shattering announcement, Silicon Valley startup NeuroTech unveiled 'MindSync', a neural-linguistic compiler that converts raw human thoughts directly into optimized C++ code. The founders declared that junior developers will be obsolete within six months, saving corporations billions. While skeptics point out that NeuroTech has not yet released a public beta or shared any latency benchmarks, the tech industry is already in a state of sheer panic and euphoria. Traditional coding bootcamps are shutting down overnight, and venture capital is flowing exclusively into NeuroTech's coffers. This is not just an update; it is a total paradigm shift that will re-engineer human society itself.";
      exampleUrl = "https://techchronicle.io/news/mindsync-ai-launch";
    } else if (type === 'politics') {
      exampleText = "Under the cover of darkness, corrupt politicians pushed through an outrageous tax bill that will rob working-class families of their hard-earned money. In a rushed midnight session, Senate leaders crammed a 400-page loophole-ridden monstrosity through the vote, ensuring that wealthy special interests and foreign lobbyists get massive kickbacks. The radical elites in Washington are actively working to bankrupt American households while funding their pet projects. Hardworking citizens will see their tax rates spike next month, while tech billionaires laugh all the way to the bank. This legislation is a direct assault on the American dream, designed by greedy bureaucrats who have never held a real job.";
      exampleUrl = "https://patriotpost.net/politics/senate-tax-robbery";
    } else if (type === 'science') {
      exampleText = "A secret plant extract discovered deep in the Amazon rainforest has been proven to cure cancer instantly, but greedy pharmaceutical giants are hiding it from the public. Recent tests on a miraculous vine called 'VitaRoot' showed a 100% success rate in destroying cancer cells. Yet, FDA regulators and global drug manufacturers are conspiring to ban the import of VitaRoot to protect their trillion-dollar chemotherapy industry. Millions of patients are suffering needlessly while a natural, free cure is locked away in corporate vaults. Scientists who tried to publish these findings have been silenced and blacklisted from major medical journals. It is time to wake up and reject the toxic poisons pushed by the medical establishment.";
      exampleUrl = "https://natureheals.com/cancer-cure-herb";
    }

    setText(exampleText);
    setUrl(exampleUrl);
    setShowExamples(false);
    onAnalyze(exampleText, exampleUrl);
  };

  if (isLoading) {
    return (
      <div className="loading-state-wrapper animate-fade-in">
        <div className="loading-card">
          <div className="loading-icon-pulse">
            <Sparkles className="pulse-spark" size={32} />
          </div>
          <h2 className="loading-title text-gradient">Analyzing Content Context</h2>
          
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${((loadingStep + 1) / RUNNING_STEPS.length) * 100}%` }}
            ></div>
          </div>
          
          <p className="loading-status-text">{RUNNING_STEPS[loadingStep]}</p>
          <div className="loading-sub-details">
            Scanning semantic patterns • Querying publisher registry • Extracting sentiment markers
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="landing-main animate-fade-in">
      <div className="dot-grid"></div>
      <div className="blur-blob blob-1"></div>
      <div className="blur-blob blob-2"></div>

      <div className="hero-section">
        <span className="badge-promo">
          <Sparkles size={13} className="primary-color" />
          AI Context Engine
        </span>
        <h1 className="hero-title">LucidLens</h1>
        <p className="hero-tagline">See beyond the headline.</p>
        <p className="hero-description">
          Understand the context behind online information with AI-powered bias detection, framing analysis, and contextual insights.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="input-form-container">
        <div className="textarea-wrapper">
          {url && (
            <div className="url-detected-badge">
              <span className="url-dot"></span>
              Detected URL: <span className="url-val">{url}</span>
            </div>
          )}
          <textarea
            value={text}
            onChange={handleTextChange}
            placeholder="Paste an article, tweet, blog, news story, or any online content..."
            rows={6}
          ></textarea>
          {error && (
            <div className="error-message">
              <AlertCircle size={14} />
              {error}
            </div>
          )}
        </div>

        <div className="action-buttons">
          <button type="submit" className="btn btn-indigo analyze-submit-btn">
            Analyze Content
            <ArrowRight size={16} />
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary examples-toggle-btn"
            onClick={() => setShowExamples(!showExamples)}
          >
            <BookOpen size={16} />
            Try an Example
          </button>
        </div>
      </form>

      {showExamples && (
        <div className="examples-dropdown-grid animate-fade-in">
          <div 
            className="example-item-card" 
            onClick={() => handleSelectExample('tech')}
          >
            <div className="example-header">
              <span className="example-tag tag-tech">Tech Hype</span>
              <span className="example-domain">techchronicle.io</span>
            </div>
            <h4>NeuroTech launches MindSync AI</h4>
            <p>Extreme claims of replacing human programmers with unreleased neural software.</p>
          </div>

          <div 
            className="example-item-card" 
            onClick={() => handleSelectExample('politics')}
          >
            <div className="example-header">
              <span className="example-tag tag-politics">Political Bias</span>
              <span className="example-domain">patriotpost.net</span>
            </div>
            <h4>Senate passes tax bill in midnight session</h4>
            <p>Inflammatory framing and omissions targeting legislation and committee votes.</p>
          </div>

          <div 
            className="example-item-card" 
            onClick={() => handleSelectExample('science')}
          >
            <div className="example-header">
              <span className="example-tag tag-science">Science Sensationalism</span>
              <span className="example-domain">natureheals.com</span>
            </div>
            <h4>Amazon Rainforest Vine cures cancer</h4>
            <p>Misrepresenting lab petri-dish culture tests as absolute human cures.</p>
          </div>
        </div>
      )}

      <div className="feature-chips-container">
        <div className="chip">
          <FileText size={13} className="chip-icon" />
          AI Summary
        </div>
        <div className="chip">
          <Sparkles size={13} className="chip-icon" />
          Bias Detection
        </div>
        <div className="chip">
          <ArrowRight size={13} className="chip-icon" />
          Missing Context
        </div>
        <div className="chip">
          <AlertCircle size={13} className="chip-icon" />
          Reliability Signals
        </div>
        <div className="chip">
          <BookOpen size={13} className="chip-icon" />
          Alternative Perspectives
        </div>
      </div>
    </div>
  );
};
