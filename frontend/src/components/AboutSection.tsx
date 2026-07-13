import React from 'react';
import { ShieldAlert, Scale, Info, Cpu } from 'lucide-react';
import './AboutSection.css';

export const AboutSection: React.FC = () => {

  return (
    <div className="about-wrapper container animate-fade-in">
      <div className="dot-grid"></div>

      {/* Hero Header */}
      <section className="about-hero">
        <span className="badge-promo">
          <Cpu size={13} />
          About LucidLens
        </span>
        <h2>Integrity in the Information Age</h2>
        <p>
          LucidLens is a modern context engine designed to scan linguistic text, reveal underlying cognitive biases, highlight emotional manipulation, and retrieve critical facts that have been left out of reports.
        </p>
      </section>

      {/* Methodology Grid */}
      <section className="methodology-grid">
        <div className="methodology-card card">
          <Scale size={24} className="m-icon icon-indigo" />
          <h4>Linguistic Bias Auditing</h4>
          <p>
            Scans sentence structure for partisan labeling, double-standards, and skewed framing designed to favor specific political or corporate agendas.
          </p>
        </div>

        <div className="methodology-card card">
          <ShieldAlert size={24} className="m-icon icon-amber" />
          <h4>Emotional Density Scanning</h4>
          <p>
            Identifies loaded adjectives, fear-mongering, and sensationalist framing designed to stimulate emotional reactions rather than logical evaluation.
          </p>
        </div>

        <div className="methodology-card card">
          <Info size={24} className="m-icon icon-emerald" />
          <h4>Retrieval of Context Gaps</h4>
          <p>
            Queries cross-referenced fact databases and public congressional records to identify and present background details omitted by authors.
          </p>
        </div>
      </section>
    </div>
  );
};
