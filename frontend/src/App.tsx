import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { AnalysisInput } from './components/AnalysisInput';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { AboutSection } from './components/AboutSection';
import { analyzeText } from "./services/api";
import type { AnalysisResult } from './utils/analysisEngine';
import { mapSarvamResponse } from "./utils/responseMapper";
import { Eye } from 'lucide-react';
import './App.css';


function App() {
  const [activeTab, setActiveTab] = useState<string>('analyze');
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);


  const handleAnalyze = async (
    text: string,
    url?: string
  ) => {

    setIsLoading(true);
    setActiveTab("analyze");

    try {

      const sarvamResult = await analyzeText(text, url);

      console.log("Sarvam:", sarvamResult);


      const mappedResult = mapSarvamResponse(
        sarvamResult,
        text,
        url
      );


      setCurrentAnalysis(mappedResult);


    } catch (error) {

      console.error(
        "Analysis error:",
        error
      );

    } finally {

      setIsLoading(false);

    }
  };

  const handleResetAnalysis = () => {
    setCurrentAnalysis(null);
    setIsLoading(false);
  };

  return (
    <div className="app-layout">
      {/* Dynamic Background elements */}
      <div className="dot-grid"></div>
      <div className="blur-blob blob-1"></div>
      <div className="blur-blob blob-2"></div>

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onResetAnalysis={handleResetAnalysis}
      />

      <main className="main-content-viewport">
        {activeTab === 'analyze' && (
          currentAnalysis ? (
            <AnalysisDashboard
              result={currentAnalysis}
              onReset={handleResetAnalysis}
            />
          ) : (
            <AnalysisInput
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
            />
          )
        )}

        {activeTab === 'about' && (
          <AboutSection />
        )}
      </main>

      {/* Modern SaaS Editorial Footer */}
      <footer className="app-footer">
        <div className="footer-container">
          <div className="footer-left">
            <div className="footer-brand">
              <Eye className="footer-logo" size={16} />
              <span>LucidLens</span>
            </div>
            <p className="footer-tagline">See beyond the headline.</p>
            <p className="footer-copyright">
              © {new Date().getFullYear()} LucidLens AI Technologies. All rights reserved.
            </p>
          </div>

          <div className="footer-right-grid">
            <div className="footer-links-col">
              <h4>Product</h4>
              <button onClick={() => { setActiveTab('analyze'); handleResetAnalysis(); }}>Analyzer</button>
              <button onClick={() => setActiveTab('examples')}>Examples</button>
            </div>

            <div className="footer-links-col">
              <h4>Resources</h4>
              <button onClick={() => setActiveTab('about')}>Methodology</button>
              <button onClick={() => setActiveTab('about')}>Extension</button>
              <a href="https://example.com/api-docs" target="_blank" rel="noopener noreferrer">API Docs</a>
            </div>

            <div className="footer-links-col">
              <h4>Security & Legal</h4>
              <a href="https://example.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
              <a href="https://example.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>
              <a href="https://example.com/trust" target="_blank" rel="noopener noreferrer">Trust Registry</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
