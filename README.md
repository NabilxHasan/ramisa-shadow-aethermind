# RAMISA Shadow

DU_deadpoets · Aethermind 2026 Round 1

[Open the interactive prototype](https://nabilxhasan.github.io/ramisa-shadow-aethermind/?v=20261205-5)

RAMISA Shadow is a personal safety concept for Bangladesh. Its safety tools include Shake-to-SOS, AI Threat Guard, journey plans, private check-ins, and manual emergency options. The planned Medical and Healthcare application is access to crisis care, aligned with SDG target 5.2.

## Core protection

- **Shake-to-SOS** can attempt an emergency SMS to configured trusted contacts in the Android app after three deliberate shakes. The Android feature requires opt-in, SMS permission and cellular service. Location is included when available.
- **AI Threat Guard** uses YAMNet on Android to flag possible distress sounds during an opted-in session. Confirmation opens SOS review, where sending is a separate action.
- **Shadow** adds a reviewable journey plan, a private check-in, and a welfare-message preview. The browser uses scripted examples to illustrate possible timing or route anomalies. Broader routine detection is proposed.

## Try it

1. From **Shadow**, open **Shake-to-SOS** and choose **Simulate three shakes** to see the sample SMS attempt.
2. Open **AI Threat Guard** and choose **Simulate distress sound**. Open **Review SOS** or dismiss the prompt.
3. In **Chat**, choose **Get me home** and start the sample plan. In **Plans**, preview a missed check-in to inspect the welfare draft and stop the scenario.
4. In **Tools → Everyday → Ride Safety**, choose **View offline map** to open the bundled sample campus map.
5. In **Manual tools**, enter a sample landmark to preview an SMS draft. **Send SMS** is a disabled app control. To try the offline interface, keep the page open and switch the browser to offline mode.

To run locally, download or clone this repository and serve its root with any static file server. For example, run `python -m http.server 8000` and open `http://localhost:8000/`. No installation, environment variables or credentials are required. The prototype UI is in English. Bangla localization is planned.

## Round 1 scope

- Static HTML, CSS and vanilla JavaScript. The prototype uses simulated shake and sound events, sample contacts, scripted responses and simulated check-ins. The browser may store display preferences locally.
- The offline map is a bundled illustration. Manual tools prepare preview text locally and let you copy numbers and welfare drafts. Calls, SMS dispatch, live location, microphone access, accounts, backend services, databases, external APIs and AI inference are outside the prototype. Use fictional inputs while evaluating.
- Feature sheets keep app-only setup and manual fallback controls disabled. The dedicated Manual tools area is available directly from Home, Settings and related tiles in the Manual category.
- The deployed page can continue its demo interactions if connectivity drops after loading. The local static files also run without internet access.
- This repository contains the December 5 Shadow frontend handoff and its Round 1 adaptations. RAMISA is also the name of a separate earlier Android safety project. Its source, APK, service integrations and Git history are excluded from this entry.

## Proposed next round

If shortlisted, build a narrow Bangla/English intent-to-plan flow, an on-device check-in timer, a user-reviewed trusted-contact handoff and a verified crisis-care referral directory. Test cancellation, offline fallback and the time it takes to reach a useful action. The intended pilot keeps core safety tools free and tests whether campuses and NGO partners would fund rollout and training.

## Tools and disclosure

- **Prototype** — HTML, CSS, JavaScript and the supplied Shadow design handoff. Icon SVGs are rendered by vendored [Lucide](https://lucide.dev/) v1.17.0, under the included [ISC and MIT notices](licenses/LUCIDE-LICENSE.txt). GitHub Pages serves the files.
- **AI assistance** — OpenAI Codex assisted with frontend adaptation, verification, documentation, pitch deck development and pitch-video scripting and composition. Microsoft Edge neural text-to-speech provided synthetic pitch narration. The prototype uses scripted UI states and makes zero AI or other external API calls.
- **Pitch production** — ReportLab for the PDF. HyperFrames, GSAP and FFmpeg for video, Playwright for interface capture, and NumPy for audio production. The neural voice was `en-IN-NeerjaNeural` via `edge-tts`.
- **License** — This repository’s project code is available under the [MIT License](LICENSE). The bundled library retains its own notices.

[Official Aethermind 2026 rulebook](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf#page=8)

[Bangladesh government emergency numbers](https://bangladesh.gov.bd/?option=com&q=bn) · [Ministry of Women and Children Affairs crisis-care programme](https://mowca.gov.bd/pages/static-pages/694032c435ce18e1c05620bb)
