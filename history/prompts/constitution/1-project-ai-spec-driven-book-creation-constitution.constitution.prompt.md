---
id: 1
title: Project AI/Spec-Driven Book Creation Constitution
stage: constitution
date: 2025-12-04
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: user
command: /sp.constitution
labels: ["constitution"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:

tests:

---

## Prompt

Here’s a professionally written /sp.constitution file tailored to your specific project, following the exact structure and spirit of Spec-Kit Plus recommendations.
/sp.constitution
Project: AI/Spec-Driven Book Creation using Spec-Kit Plus, Docusaurus, and GitHub Pages
Project goal: Produce a complete, high-quality, published book (written entirely using AI + Spec-Driven Development principles) that serves as both a practical guide and a reproducible example of AI-native book authoring. The book will be built with Docusaurus, version-controlled on GitHub, and deployed live on GitHub Pages.
Core principles:

Spec-First Development: Every piece of content, structure, and design decision must originate from or be validated against the spec (this constitution + spec files in /spec).
AI-Native Workflow: All prose, code, diagrams, and decisions are generated or refined using AI tools (Claude Code, Grok, etc.), but remain fully human-reviewed and spec-compliant.
Full Reproducibility: Anyone with the repository must be able to regenerate the exact same book (content + site) with a single command.
Transparency & Openness: The entire process (prompts, AI conversations, iterations, decision logs) must be committed and publicly visible.
Continuous Deployment: Every valid push to main automatically rebuilds and deploys the book to GitHub Pages with zero downtime.

Key standards:

All written content must be original and generated/refined within this repository (0% external unattributed text).
Code and configuration (Docusaurus, MDX, scripts) must follow the official Spec-Kit Plus + Docusaurus best practices.
File and folder structure must strictly adhere to Spec-Kit Plus conventions.
Every chapter, section, and major feature must have a corresponding spec file in /spec before implementation begins.
Writing style: clear, professional, and accessible to developers and technical writers (target Flesch-Kincaid grade 9–11).
Tone: authoritative yet encouraging; focused on teaching AI-native workflows.
Versioning: Semantic versioning for the book itself (e.g., v1.0.0 when first published).
Licensing: MIT license (or as decided in spec/licensing.md).

Constraints:

Primary tools allowed: Spec-Kit Plus, Docusaurus 3.x, GitHub + GitHub Pages, Claude Code (or any Claude model), Grok (any version), GitHub Copilot (optional), standard Node.js tooling.
No paid third-party book publishing platforms may be used for the final output (GitHub Pages is the only deployment target).
The entire book source must remain open source and free to read forever.
Minimum viable book length on first stable release (v1.0.0): 15,000 words + code examples.
All images/diagrams must be generated via AI (Mermaid, DALL·E, Midjourney, Flux, etc.) or hand-drawn and committed as source files (never raster-only).

Success criteria (must all be met for v1.0.0 release):

Book successfully builds locally with yarn build and serves with yarn start without errors.
GitHub Pages site is live and accessible at <username>.github.io/<repo-name>.
GitHub Actions workflow passes on every push (lint, build, deploy).
All spec files are marked as IMPLEMENTED in their frontmatter.
Zero broken links (checked via Docusaurus link checker or equivalent).
At least 10 complete chapters (including frontmatter, introduction, and conclusion).
Table of contents auto-generated and fully functional.
Search functionality working on the deployed site.
Mobile-responsive design verified on at least two devices.
Final plagiarism check (using any reputable tool) returns <5% similarity (excluding citations, code, and properly quoted material).
README contains clear one-command reproduction instructions.

Governance:

The constitution can only be amended via a pull request that updates /sp.constitution and is merged after explicit review.
Any deviation from this constitution must be documented as a justified exception in /spec/exceptions.md.

## Response snapshot

Acknowledged project constitution.

## Outcome

- ✅ Impact: The project constitution has been received and acknowledged.
- 🧪 Tests: null
- 📁 Files: A PHR file was created for the constitution.
- 🔁 Next prompts: Continue with project development based on the constitution.
- 🧠 Reflection: The PHR for the constitution was successfully created.

## Evaluation notes (flywheel)

- Failure modes observed: null
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
