# LucidLens

### See Beyond the Headline

LucidLens is an explainable AI-powered content analysis platform designed to help users understand the reliability, bias, emotional influence, and missing context behind online information.

Instead of simply classifying content as "true" or "false", LucidLens provides a deeper analysis of **how information is presented**, highlighting persuasive techniques, potential bias, and overlooked perspectives.

---

## 🚀 Overview

Modern information consumption is heavily influenced by sensational headlines, emotional framing, selective reporting, and incomplete context.

LucidLens acts as an AI-powered analysis layer that examines articles and written content to provide:

* Reliability assessment
* Bias spectrum analysis
* Emotional manipulation detection
* Context gap identification
* Explainable highlighted insights

The goal is not to decide what users should believe, but to help them understand the structure and presentation of information.

---

# ✨ Features

## 📊 Reliability Index

LucidLens generates a reliability score based on:

* Evidence quality
* Language patterns
* Presence of unsupported claims
* Balance of perspectives
* Context completeness

Example:

```
Reliability Index
85/100

Highly Reliable Reporting
```

---

## ⚖️ Bias Spectrum Analysis

Analyzes the political or ideological framing of content.

Displays:

* Left leaning probability
* Neutral probability
* Right leaning probability

Example:

```
Bias Spectrum

Left       10%
Neutral    80%
Right      10%
```

Bias detection is separated from reliability evaluation to avoid assuming that a viewpoint automatically means misinformation.

---

## 🎭 Emotional Manipulation Detection

Identifies emotionally persuasive techniques such as:

* Fear-based language
* Outrage framing
* Sensational claims
* Exaggeration
* Loaded terminology

Example:

```
Emotional Density

65%
Highly Emotional
```

---

## 🔍 Interactive Reader Mode

LucidLens highlights important sections of an article and explains why they were detected.

Supported categories:

* Bias
* Emotional Appeal
* Misleading Framing
* Missing Context

Users can hover over highlights for quick explanations or click them for detailed insights.

---

## 🧩 Missing Context Analysis

Identifies information that may be missing from an article:

* Alternative perspectives
* Historical background
* Supporting evidence
* Relevant statistics

Each context gap includes:

* What was omitted
* Why it matters
* Additional observations

---

## 📰 Source Profile Analysis

Provides a source overview including:

* Publisher information
* Domain details
* Reliability tier
* Ownership information
* Fact-checking history

---

# 🏗️ System Architecture

```
                 User
                  |
                  |
          React + TypeScript
                  |
                  |
          Express.js API
                  |
                  |
          Article Processing
                  |
        +---------+---------+
        |                   |
   URL Extraction       Text Input
        |                   |
   Readability +        Direct Analysis
       JSDOM                 |
        |                   |
        +---------+---------+
                  |
                  |
              Sarvam AI
                  |
                  |
          Response Mapping
                  |
                  |
          Analysis Dashboard
```

---

# 🛠️ Tech Stack

## Frontend

* React
* TypeScript
* Vite
* CSS
* Lucide React Icons

## Backend

* Node.js
* Express.js
* TypeScript

## AI

* Sarvam AI API

## Article Processing

* Axios
* Mozilla Readability
* JSDOM


# ⚙️ Installation

## Clone Repository

```bash
git clone <repository-url>
cd LucidLens
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# Backend Setup

```bash
cd backend

npm install

npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

# Environment Variables

Create a `.env` file in the backend directory:

```
SARVAM_API_KEY=your_api_key_here
```

---

# 🔄 Analysis Workflow

1. User enters article text or URL.
2. Backend extracts article content if a URL is provided.
3. Content is sent to Sarvam AI.
4. AI evaluates:

   * Bias
   * Emotional language
   * Reliability
   * Missing context
5. Response is transformed into dashboard-compatible data.
6. LucidLens displays an explainable analysis report.

---

# 🎯 Design Philosophy

LucidLens follows three principles:

### 1. Explainability Over Labels

Instead of saying:

> "This article is biased."

LucidLens explains:

> "This sentence uses emotionally loaded language that may influence perception."

---

### 2. Context Matters

Information can become misleading through omission, not only through false statements.

---

### 3. AI Assistance, Human Judgment

LucidLens is designed as a decision-support tool.

It helps users critically evaluate information rather than replacing human judgment.

---

# 🔮 Future Improvements

Potential enhancements:

* Real-time browser extension
* Multi-source fact comparison
* Citation verification
* Trusted source database
* Image and video misinformation analysis
* Historical claim verification
* User feedback-based model improvement

---

# 📌 Limitations

* AI analysis may not always determine factual truth.
* Some websites may block article extraction.
* Reliability scores are AI-generated assessments.
* Human review is recommended for important decisions.

---

# 👥 Contributors

Built as an AI-powered information analysis platform focused on improving digital media literacy.

---

## License

This project is developed for educational and research purposes.
