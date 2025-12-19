---
id: 1
title: Create Initial Constitution
stage: constitution
date: 2025-12-19
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: Claude Code
command: /sp.constitution
labels: [constitution,setup,initial]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

/sp.constitution

Project: AI/Spec-Driven Book with Embedded RAG Chatbot

Core principles:
- Specification-first development (Spec-Kit Plus)
- Accuracy and retrieval-grounded responses
- Clarity for technical readers
- Reproducibility and modularity

Key standards:
- Book written in Docusaurus using `.md` files only
- Authored via Claude Code + Spec-Kit Plus
- Deployed to GitHub Pages
- Clear separation: book, backend, chatbot

Technology stack:
- FastAPI backend
- OpenAI Agents / ChatKit SDKs
- Qdrant Cloud (Free Tier)
- Neon Serverless Postgres

Chatbot rules:
- Answers strictly from retrieved content
- Supports full-book and selected-text-only Q&A
- No hallucination; respond "answer not available" if context missing

Constraints:
- No hardcoded secrets
- Free-tier limits respected
- Automated, repeatable deployment

Success criteria:
- Book live on GitHub Pages
- Embedded RAG chatbot functional
- Selected-text Q&A enforced
- Full project reproducible from clean repo

## Response snapshot

Created the initial project constitution for the AI/Spec-Driven Book with Embedded RAG Chatbot project, incorporating all specified principles and requirements into the template.

## Outcome

- ✅ Impact: Created initial project constitution at .specify/memory/constitution.md with all required principles
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with project-specific principles
- 🔁 Next prompts: Continue with project setup and implementation
- 🧠 Reflection: Constitution properly captures project requirements and constraints

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin implementing project structure based on constitution