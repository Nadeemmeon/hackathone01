<!--
Sync Impact Report:
- Version change: N/A → 1.0.0 (initial creation)
- Modified principles: N/A (new constitution)
- Added sections: All principles and sections for AI/Spec-Driven Book with Embedded RAG Chatbot project
- Removed sections: N/A
- Templates requiring updates: ✅ updated / ⚠ pending (none needed for initial creation)
- Follow-up TODOs: None
-->
# AI/Spec-Driven Book with Embedded RAG Chatbot Constitution

## Core Principles

### I. Specification-First Development
Specification-first development using Spec-Kit Plus; All features must be fully specified before implementation begins; Clear acceptance criteria required for every deliverable.

### II. Accuracy and Retrieval-Grounded Responses
Chatbot responses must be strictly grounded in retrieved content; No hallucination allowed - respond "answer not available" when context is insufficient; All answers must cite specific sources from the book content.

### III. Technical Clarity for Readers
Documentation and code must be clear and understandable to technical readers; All architectural decisions must be explained with rationale; Complex concepts should be broken down into digestible parts.

### IV. Reproducibility and Modularity
All processes must be automated and repeatable from a clean repository state; Components should be modular and independently deployable; Clear separation between book content, backend services, and chatbot functionality.

### V. Docusaurus-Based Documentation
Book content must be authored in Docusaurus using `.md` files only; All navigation and structure follows Docusaurus conventions; Content is optimized for web-based reading and search.

### VI. Free-Tier Resource Compliance
All infrastructure must operate within free-tier limits of selected services (Qdrant Cloud, Neon Serverless Postgres); Resource usage is monitored and optimized to prevent unexpected costs; Deployment process respects service limitations and quotas.

## Technology Stack Requirements
Backend built with FastAPI for performance and ease of development; OpenAI Agents/ChatKit SDKs for intelligent chatbot functionality; Qdrant Cloud for vector storage and retrieval; Neon Serverless Postgres for relational data persistence; GitHub Pages for static book hosting.

## Development Workflow
Development follows Claude Code + Spec-Kit Plus methodology; All code changes must pass automated tests before merging; Continuous integration ensures reproducible builds; Branch-based workflow with feature branches and pull requests for code review.

## Governance
This constitution governs all development activities for the AI/Spec-Driven Book project; All team members must comply with these principles; Amendments require explicit documentation and approval process; Regular compliance reviews ensure adherence to established practices.

**Version**: 1.0.0 | **Ratified**: 2025-12-19 | **Last Amended**: 2025-12-19
