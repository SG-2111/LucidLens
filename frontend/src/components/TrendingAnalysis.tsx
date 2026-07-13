import React from 'react';
import { Eye, TrendingUp } from 'lucide-react';
import './TrendingAnalysis.css';

interface TrendingItem {
  id: string;
  category: 'tech' | 'politics' | 'science';
  categoryLabel: string;
  title: string;
  domain: string;
  summary: string;
  score: number;
  bias: string;
  emotionalDensity: number;
}

const TRENDING_ITEMS: TrendingItem[] = [
  {
    id: 'tech',
    category: 'tech',
    categoryLabel: 'Tech Hype',
    title: "Revolutionary AI Startup Launches 'MindSync'—The End of Human Coding is Nigh",
    domain: 'techchronicle.io',
    summary: 'A widely shared product release claiming software engineering will be entirely obsolete within six months, lacking public testing data or developer growth context.',
    score: 62,
    bias: 'Neutral / Tech-Optimist',
    emotionalDensity: 68
  },
  {
    id: 'politics',
    category: 'politics',
    categoryLabel: 'Political Bias',
    title: "Senate Pass Outrageous Tax Bill in Midnight Session, Robbing Families to Feed Corrupt Special Interests",
    domain: 'patriotpost.net',
    summary: 'Partisan opinion column utilizing highly inflammatory vocabulary, framing standard voting procedures as criminal activities and misrepresenting tax rate changes.',
    score: 41,
    bias: 'Strong Right-Wing Tilt',
    emotionalDensity: 85
  },
  {
    id: 'science',
    category: 'science',
    categoryLabel: 'Medical Miracle',
    title: "Miracle Herb From Amazon Rainforest Cures Cancer Instantly, Big Pharma Suppresses The Truth",
    domain: 'natureheals.com',
    summary: 'Sensational health blog presenting laboratory petri-dish cell culture tests as absolute human clinical cures, while pushing corporate conspiracy narratives.',
    score: 35,
    bias: 'Anti-Establishment / Alternative Health',
    emotionalDensity: 72
  }
];

interface TrendingAnalysisProps {
  onSelectExample: (id: 'tech' | 'politics' | 'science') => void;
}

export const TrendingAnalysis: React.FC<TrendingAnalysisProps> = ({ onSelectExample }) => {
  return (
    <div className="trending-container container animate-fade-in">
      <div className="dot-grid"></div>
      
      <div className="trending-hero">
        <span className="badge-promo">
          <TrendingUp size={13} />
          Trending Analysis Directory
        </span>
        <h2>Curated Sandbox Cases</h2>
        <p>
          Select one of our analyzed sample cases below to load it into the **LucidLens** reader mode. See how our engine dissects language patterns, highlights misleading framing, and retrieves missing factual context.
        </p>
      </div>

      <div className="trending-grid">
        {TRENDING_ITEMS.map((item) => (
          <div 
            key={item.id} 
            className="trending-card card"
            onClick={() => onSelectExample(item.id as 'tech' | 'politics' | 'science')}
          >
            <div className="t-card-header">
              <span className={`t-category-badge t-${item.category}`}>
                {item.categoryLabel}
              </span>
              <span className="t-domain">{item.domain}</span>
            </div>

            <h3 className="t-title">{item.title}</h3>
            <p className="t-summary">{item.summary}</p>

            <div className="t-stats-row">
              <div className="t-stat">
                <span className="stat-lbl">Reliability Index</span>
                <span className={`stat-val ${item.score >= 60 ? 'txt-mixed' : 'txt-low'}`}>
                  {item.score}/100
                </span>
              </div>
              <div className="t-stat">
                <span className="stat-lbl">Partisan Bias</span>
                <span className="stat-val truncate-bias">{item.bias}</span>
              </div>
              <div className="t-stat">
                <span className="stat-lbl">Emotional Density</span>
                <span className="stat-val">{item.emotionalDensity}%</span>
              </div>
            </div>

            <div className="t-card-footer">
              <span className="footer-action">
                Inspect Context Report
                <Eye size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
