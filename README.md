<div align="center">

# BriefReady

### Don't Guess. Get Ready.

**Turn unclear project requests into clear, structured and actionable project briefs.**

An AI-powered project brief review platform built for freelancers, developers, designers and small teams.

[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-Backend-000000?logo=express)](https://expressjs.com/)
[![Gemini](https://img.shields.io/badge/Google-Gemini-8E75B2?logo=googlegemini)](https://ai.google.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite)](https://vite.dev/)

[Repository](https://github.com/Ardhaya-Johari/BriefReady) · [Backend API](https://briefready-266e.onrender.com) · [Report an Issue](https://github.com/Ardhaya-Johari/BriefReady/issues)

</div>

---

## Table of Contents

- [About the Project](#-about-the-project)
- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Key Features](#-key-features)
- [How It Works](#-how-it-works)
- [Example Analysis](#-example-analysis)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Design Principles](#-design-principles)
- [Known Limitations](#-known-limitations)
- [Future Roadmap](#-future-roadmap)
- [License](#-license)

---

## About the Project

**BriefReady** is an AI-powered web application designed to bridge the communication gap between clients and project builders.

Freelancers and small teams frequently receive project requests through emails, chats and informal conversations. These requests often contain incomplete requirements, vague expectations and missing responsibilities.

BriefReady transforms such unstructured requests into organized, reviewable project briefs without silently converting assumptions into facts.

It helps users understand:

- What the client has explicitly requested.
- What requirements are ambiguous.
- What important information is missing.
- Which questions should be asked before starting.
- What deliverables have been identified.
- What the resulting project brief should look like.

The goal is simple: **understand the project before committing to the project.**

---

## Problem Statement

Imagine a freelancer receives the following request:

> Build a modern website for my business. I need it quickly.

Although this sounds like a straightforward project, it leaves several important decisions unanswered.

- How many pages are required?
- What features should be included?
- Who will provide the content?
- What design style does the client expect?
- What does "quickly" mean?
- Who will handle hosting?
- What defines successful completion?

Starting development without clarification can lead to:

| Problem | Consequence |
|---|---|
| Unclear requirements | Incorrect implementation |
| Missing project scope | Scope expansion |
| Undefined deadlines | Scheduling conflicts |
| Unassigned responsibilities | Delays and confusion |
| Silent assumptions | Client dissatisfaction |
| Poor documentation | Rework and extra costs |

Freelancers and small teams often lack dedicated project managers to identify these gaps.

BriefReady addresses this problem by making uncertainty visible before development begins.

---

## Our Solution

BriefReady provides a structured AI-assisted review of project requests.

Instead of simply generating a polished brief, it separates the original information into meaningful categories.

| Category | Purpose |
|---|---|
| Confirmed | Explicitly stated requirements |
| Unclear | Ambiguous statements requiring clarification |
| Missing | Important information not provided |
| Questions | Clarification questions for the client |
| Checklist | Identified project deliverables |
| Brief | Draft project documentation |

### What makes BriefReady different?

Traditional AI text generators may fill information gaps by making assumptions.

BriefReady is designed around a different principle:

> Missing information should be clarified, not invented.

The user remains in control of the final brief, while unresolved decisions remain visible.

---

## Key Features

### 01. AI-Powered Request Analysis

Paste an informal project request and receive a structured analysis.

BriefReady processes natural-language descriptions and organizes relevant project information.

### 02. Confirmed Requirements

Identify explicitly mentioned requirements and associate them with supporting wording from the original request.

This improves traceability between the client request and the resulting analysis.

### 03. Ambiguity Detection

Identify vague expressions such as:

- Modern design
- Fast delivery
- Professional appearance
- User-friendly experience
- High performance
- Simple interface

These descriptions may sound meaningful but often require additional clarification.

### 04. Missing Information Detection

Identify important information that may be necessary to establish project scope.

Examples include:

- Deadline
- Project responsibilities
- Content ownership
- Technical constraints
- Design requirements
- Acceptance criteria

### 05. Smart Clarification Questions

Generate relevant questions that can be communicated directly to the client.

This helps establish shared expectations before development begins.

### 06. Deliverables Checklist

Organize identified deliverables into a readable checklist that can be used during project planning.

### 07. Editable Project Brief

Generate a draft brief that users can review and refine.

Unresolved information can remain marked as **To be confirmed**.

### 08. Copy-Friendly Output

Reuse reviewed information in project documentation, planning tools or client communication.

### 09. Structured AI Responses

The backend uses structured response generation and schema validation to organize AI output into predictable categories.

---

## How It Works

BriefReady follows a simple workflow from raw request to actionable documentation.

| Step | Process |
|---|---|
| 01 | User pastes a project request |
| 02 | Frontend sends the request to the backend |
| 03 | Backend validates the request |
| 04 | Gemini analyzes the original wording |
| 05 | AI returns structured project information |
| 06 | Backend processes and validates the response |
| 07 | Frontend displays the categorized analysis |
| 08 | User reviews, edits and copies the brief |

### Workflow Diagram

```mermaid
flowchart TD
    A[Client Project Request] --> B[Paste into BriefReady]
    B --> C[React Frontend]
    C --> D[Express Backend]
    D --> E[Request Validation]
    E --> F[Google Gemini AI]
    F --> G[Structured JSON Response]
    G --> H[Response Validation]
    H --> I[Project Review Dashboard]
    I --> J[Confirmed Requirements]
    I --> K[Unclear Requirements]
    I --> L[Missing Information]
    I --> M[Clarification Questions]
    I --> N[Deliverables Checklist]
    I --> O[Editable Project Brief]
```

---

## Example Analysis

### Input Request

```text
I need a modern website for my clothing business.

It should include a homepage, product gallery
and contact form.

The website must be mobile-friendly.

I want the website completed quickly.
```

### Confirmed Requirements

| Requirement | Original Evidence |
|---|---|
| Homepage | "a homepage" |
| Product gallery | "product gallery" |
| Contact form | "contact form" |
| Mobile-friendly layout | "The website must be mobile-friendly." |

### Unclear Requirements

| Statement | Reason |
|---|---|
| Modern website | Visual style is undefined |
| Completed quickly | Exact deadline is missing |

### Missing Information

- Exact delivery date
- Number of products
- Content and image provider
- Branding guidelines
- Hosting responsibilities
- Acceptance criteria

### Suggested Clarification Questions

1. What is the expected delivery date?
2. How many products should be displayed?
3. Will you provide product images and descriptions?
4. Do you have existing branding guidelines?
5. Who will manage hosting and domain access?
6. What will determine successful project completion?

### Deliverables Checklist

- [ ] Homepage
- [ ] Product gallery
- [ ] Contact form
- [ ] Mobile-friendly layout

### Generated Draft Brief

**Project:** Clothing Business Website

**Objective:** Develop a modern, mobile-friendly website for a clothing business.

**Confirmed Scope:**

- Homepage
- Product gallery
- Contact form
- Responsive layout

**Delivery Date:** To be confirmed.

**Content Responsibility:** To be confirmed.

**Design Direction:** To be confirmed.

**Acceptance Criteria:** To be confirmed.

> This example demonstrates the intended analysis format. Actual AI-generated results may vary depending on the original request.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Development server and build tooling |
| JavaScript | Application logic |
| CSS | Responsive interface styling |
| Lucide React | Icons |
| Fetch API | Backend communication |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Server-side runtime |
| Express.js | REST API |
| CORS | Cross-origin communication |
| dotenv | Environment configuration |
| Zod | Structured response validation |
| Nodemon | Development server restart |

### Artificial Intelligence

| Technology | Purpose |
|---|---|
| Google Gemini | Natural-language analysis |
| Google Gen AI SDK | AI integration |
| JSON Schema | Structured response generation |

### Development and Hosting

| Technology | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source code management |
| npm | Dependency management |
| Render | Backend deployment |
| Vercel | Frontend deployment |

---

## System Architecture

BriefReady uses a separated frontend and backend architecture to keep the user interface, API logic and AI processing organized.

```mermaid
flowchart LR
    U[User] --> F[React and Vite]
    F -->|HTTP Request| B[Express API]
    B --> V[Validation]
    V --> G[Gemini AI]
    G -->|Structured Response| B
    B -->|JSON Response| F
    F --> U
```

### Frontend Responsibilities

- Accept user project requests.
- Display categorized analysis.
- Handle loading and error states.
- Support editing and copying.
- Communicate with the backend.

### Backend Responsibilities

- Validate incoming requests.
- Manage Gemini API communication.
- Process structured AI responses.
- Return organized JSON data.
- Keep API credentials server-side.

### AI Responsibilities

- Interpret natural-language requests.
- Extract explicit requirements.
- Detect ambiguity.
- Identify missing information.
- Generate clarification questions.
- Draft structured project briefs.

---

## Project Structure

```text
BriefReady/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── server/
│   ├── index.js
│   ├── gemini.js
│   ├── schema.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── .gitignore
├── LICENSE
└── README.md
```

| File | Responsibility |
|---|---|
| `App.jsx` | Main frontend application |
| `App.css` | Application styling |
| `index.js` | Express server and API routes |
| `gemini.js` | Gemini integration |
| `schema.js` | AI response validation |
| `.env` | Private local configuration |

> Environment files should remain local and must not be committed to GitHub.

---

## Getting Started

Follow the instructions below to run BriefReady locally.

### Prerequisites

- Node.js 20 or later
- npm
- Git
- Google Gemini API key

### Step 1: Clone the Repository

```bash
git clone https://github.com/Ardhaya-Johari/BriefReady.git
```

```bash
cd BriefReady
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 3: Install Backend Dependencies

Open another terminal from the project root:

```bash
cd server
npm install
```

### Step 4: Configure the Backend

Create a `.env` file inside the `server` directory.

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_working_gemini_model
```

You can obtain a Gemini API key from:

[Google AI Studio](https://aistudio.google.com/)

Replace the model placeholder with the model identifier configured in your project.

### Step 5: Configure the Frontend

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000
```

This configuration assumes that the frontend reads the API URL through `import.meta.env.VITE_API_URL`.

### Step 6: Run the Backend

```bash
cd server
npm run dev
```

Expected startup output:

```text
BriefReady API running on port 5000
```

### Step 7: Run the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed in the terminal, commonly:

```text
http://localhost:5173
```

Both frontend and backend servers should remain running during development.

---


### Frontend Configuration

File: `client/.env`

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

For local development:

```env
VITE_API_URL=http://localhost:5000
```

For production:

```env
VITE_API_URL=https://briefready-266e.onrender.com
```

### Security Guidelines

- Never upload your Gemini API key to GitHub.
- Never expose private credentials in frontend code.
- Keep `.env` files inside `.gitignore`.
- Store production secrets in the hosting dashboard.
- Only use the `VITE_` prefix for configuration safe to expose publicly.

---

## API Documentation

### Health Check

```http
GET /health
```

Used to check whether the backend health endpoint is responding.

**Local endpoint:**

```text
http://localhost:5000/health
```

**Production endpoint:**

```text
https://briefready-266e.onrender.com/health
```

### Analyze Project Request

```http
POST /api/analyze
```

**Request headers:**

```http
Content-Type: application/json
```

**Illustrative request body:**

```json
{
  "request": "Build a modern website with a homepage, product gallery and contact form. It should be mobile-friendly and completed quickly."
}
```

The request field should match the actual field expected by the backend route.

### Response Categories

| Field | Description |
|---|---|
| `projectTitle` | Suggested project title |
| `summary` | Project overview |
| `confirmed` | Explicit requirements and supporting evidence |
| `unclear` | Ambiguous requirements |
| `missing` | Missing project information |
| `questions` | Client clarification questions |
| `checklist` | Project deliverables |
| `brief` | Draft project brief |

### Error Handling

The backend handles or is designed to surface issues such as:

- Empty project requests.
- Invalid input.
- Excessively long requests.
- Missing API credentials.
- AI service failures.
- Invalid structured responses.
- Backend communication errors.

---

## Design Principles

BriefReady follows a set of principles focused on trustworthy project documentation.

### Evidence Before Assumptions

Confirmed requirements should be supported by the original project request.

### Preserve Uncertainty

Unclear information should remain visible until the client provides clarification.

### Do Not Invent Scope

Missing features, dates, responsibilities and constraints should not silently become confirmed facts.

### Human Review Matters

AI-generated output is a starting point for discussion, not a replacement for client approval.

### Keep the Original Meaning

The analysis should preserve the client's intent without changing the requested scope.

### Make Results Actionable

Every review should help users move toward clearer project decisions.

---

## Known Limitations

- AI analysis may not capture every nuance of complex requests.
- Generated results depend on the quality of the input.
- Clarification questions may require human review.
- Generated summaries and evidence may require additional consistency checks.
- AI availability depends on the configured Gemini API.
- Free hosting may introduce cold-start delays.
- Production frontend and backend communication requires end-to-end verification.
- A backend health check does not guarantee successful AI processing.

---

## Future Roadmap

The following three improvements are proposed for future development.

### 1. Interactive Client Clarification

Allow users to answer generated questions and automatically update the project brief as new information becomes available.

### 2. Scope Change and Version Comparison

Track different versions of a project brief and highlight added, removed or modified requirements.

### 3. Project Readiness and Risk Assessment

Introduce a readiness indicator that highlights unresolved high-impact decisions before project execution.

> These are planned improvements and are not claimed as currently implemented features.

---

## Why BriefReady?

Most AI writing tools focus on generating polished content.

BriefReady focuses on understanding the difference between:

- What the client said.
- What the client meant.
- What the builder still needs to know.

By making uncertainty visible, BriefReady helps create a stronger foundation for communication, planning and development.

---

## License

Distributed under the **MIT License**.

See [LICENSE](LICENSE) for more information.

---

<div align="center">

## Built for clarity before execution.

**BriefReady — Don't Guess. Get Ready.**

</div>
