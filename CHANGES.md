# Changes (15 December 2026 review)

## Quiz and learning
- Answer options are shuffled every time a quiz starts, so the right answer is no longer almost always B or C.
- Number answers accept the "−" minus sign that some phone keyboards type.
- A lesson topic can be marked complete only after the student tries its Quick Check.
- A lab mode counts towards mastery only after the student uses it, not just by opening the tab.
- Fractions Q8: the "4/2 litre" option is a deliberate trap (subtracting tops and bottoms); the solution now explains why it is wrong.

## AI
- AI hints are told the verified answer (never shown to the student), so a hint cannot point the wrong way.
- Optional `GEMINI_VERIFIER_MODEL` lets a different model do the independent check of AI practice questions.
- AI question ids now use the right chapter; hints no longer default to "Chapter 1".
- When no AI server is reachable (e.g. GitHub Pages), every "Ask AI Tutor" button and the AI Tutor menu link are hidden, and the home page no longer promises Socratic AI guidance.
- Parents see a note that questions typed into the AI Tutor go to Google Gemini.

## Server limits (cost safety)
- Visitors can no longer fake their IP address to get around limits (`TRUST_PROXY_HOPS`, default 1 for Cloud Run).
- New per-visitor daily cap (`AI_DAILY_REQUESTS_PER_IP`, default 60).
- AI practice counts as the number of Gemini calls it really makes.
- Daily usage is saved to a file, so restarting the server no longer resets the budget.
- `/api/ai/health` no longer publishes usage numbers.
- Still recommended on Cloud Run: maximum instances = 1, plus a quota on the Gemini API key.

## LearnwithNitin brand kit
- Name written as LearnwithNitin everywhere; product named "Maths Academy by LearnwithNitin".
- Baloo 2 headings and Nunito body text, self-hosted in `src/fonts/`.
- Exact brand colours (navy #0b2a86, gold #fbb90b, ivory #fbf6ea, green/red for right/wrong only).
- Navy header with a gold bottom border; official logo with gold ring; logo favicon.
- Standard footer with the Facebook QR code (facebook.com/LearnwithNJ), motto, privacy line and © year.
- "Hi, I'm Nitin!" card on the home page.
- Standard LearnwithNitin certificate on the chapter quiz result screen.
- 1200 × 630 share card (`public/brand/share-card.png`) and full link-preview tags; the GitHub Pages workflow fills in the site address.

## Layout
- Header no longer overflows on phones (menu button fully visible, 44 px tap target).
