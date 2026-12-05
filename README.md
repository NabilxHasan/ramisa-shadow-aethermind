# RAMISA Shadow

DU_deadpoets · Aethermind 2026 Round 1

[Open the interactive prototype](https://nabilxhasan.github.io/ramisa-shadow-aethermind/)

RAMISA Shadow is a personal safety planning concept for Bangladesh. The Aethermind 2026 Round 1 prototype shows how a person could review a journey plan, check in privately, and decide whether to prepare a welfare message for someone they trust. The planned Medical and Healthcare application is access to crisis care, aligned with SDG target 5.2.

## Try it

1. In **Chat**, choose **Get me home** or type “take me home safely”.
2. Open the plan, review its options and choose **Start plan**.
3. Open **Plans** and preview a check-in for the active plan. Preview a missed reply, then review the sample welfare message or end the scenario with **I’m safe — stop**.
4. Try **Manual tools** to enter a sample landmark and copy a prepared message. To see the offline interface, keep the page open and switch the browser to offline mode.

To run locally, download or clone this repository and serve its root with any static file server. For example, run `python -m http.server 8000` and open `http://localhost:8000/`. No installation, environment variables or credentials are required. The prototype UI is in English. Bangla localization is planned.

## Round 1 scope

- Static HTML, CSS and vanilla JavaScript. The frontend interaction state uses sample contacts, scripted chat responses, a sample transcript and simulated check-ins. The browser may store display preferences locally.
- The manual flow builds copyable text locally. Calls, messaging, location, microphone access, accounts, backend services, databases, external APIs and AI inference are outside the prototype. Use fictional inputs while evaluating.
- The deployed page can continue its demo interactions if connectivity drops after loading. The local static files also run without internet access.
- This repository contains the December 5 Shadow frontend handoff and its Round 1 adaptations. RAMISA is also the name of a separate earlier Android safety project. Its source, APK, service integrations and Git history are excluded from this entry.

## Proposed next round

If shortlisted, build a narrow Bangla/English intent-to-plan flow, an on-device check-in timer, a user-reviewed trusted-contact handoff and a verified crisis-care referral directory. Test failed delivery, cancellation, offline fallback and the time it takes to reach a useful action. The intended pilot keeps core safety tools free and tests whether campuses and NGO partners would fund rollout and training.

## Tools and disclosure

- **Prototype** — HTML, CSS, JavaScript and the supplied Shadow design handoff. Icon SVGs are rendered by vendored [Lucide](https://lucide.dev/) v1.17.0, under the included [ISC and MIT notices](licenses/LUCIDE-LICENSE.txt). GitHub Pages serves the files.
- **AI assistance** — OpenAI Codex assisted with frontend adaptation, verification, documentation, pitch deck development and pitch-video scripting and composition. Microsoft Edge neural text-to-speech provided synthetic pitch narration. The prototype uses scripted UI states and makes zero AI or other external API calls.
- **Pitch production** — ReportLab for the PDF. HyperFrames, GSAP and FFmpeg for video, Playwright for interface capture, and NumPy for audio production. The neural voice was `en-IN-NeerjaNeural` via `edge-tts`.
- **License** — This repository’s project code is available under the [MIT License](LICENSE). The bundled library retains its own notices.

[Official Aethermind 2026 rulebook](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf#page=8)

[Bangladesh government emergency numbers](https://bangladesh.gov.bd/?option=com&q=bn) · [Ministry of Women and Children Affairs crisis-care programme](https://mowca.gov.bd/pages/static-pages/694032c435ce18e1c05620bb)
