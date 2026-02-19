# Coffee Personality Quiz — Requirements
*Basecamp Coffee | What's Your Coffee Personality?*

---

## Overview

A personality quiz that helps Basecamp Coffee customers discover their coffee identity. Users answer 5 lifestyle questions and receive a single personality result with a matching coffee recommendation.

---

## Personality → Coffee Pairings (5 results)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| Health Nut | Oat Milk Americano | "Wellness in every sip" |
| Practical Pragmatist | Large Drip, Whatever's Fresh | "Just make it work" |
| The Refined Regular | Flat White | "You've done the research. This is the one." |

---

## Result Display

**Single recommendation** — show the user their top personality match only.

Example: *"You're a Zen Minimalist! Your coffee: Black Coffee, Single Origin."*

---

## Visual Style

**Warm & Cozy** — earth tones, soft gradients, inviting feel.
- Background: warm gradient (#F5ECD7 → #E8D5B7)
- Accent color: coffee brown (#C47B2B, #6B4423)
- Card: semi-transparent white with soft shadow
- Typography: Playfair Display (headings) + Lato (body)
- Buttons: pill-shaped, warm brown
- Border radius: generous, soft (12-24px)

Reference: style-preview-4.html

---

## Images

**Placeholder cards** for each personality result (styled with color/icon for each type). Real AI-generated images to be swapped in later.

Prompt style for future image generation: fun illustrated character portrait combining the personality + coffee type, warm earthy illustration style, cozy coffee shop aesthetic.

---

## Icons

To be decided during build — can add emoji or icon next to each answer option for polish.

---

## Quiz Questions

**Style:** Lifestyle & preferences

**Q1: It's Saturday morning. What does your ideal start look like?**
- Quiet, alone, perfect cup, no distractions → Zen Minimalist
- Up early, workout, fuel up and go → Bold Adventurer
- Slow morning, healthy breakfast, feel good → Health Nut
- Get the essentials done, then enjoy the day → Practical Pragmatist
- Coffee ritual first — the good stuff, done right → Refined Regular

**Q2: How do you choose a restaurant?**
- Somewhere I've never been — the more unfamiliar, the better → Bold Adventurer
- I already know what I want before I get there → Refined Regular
- Somewhere with solid healthy options → Health Nut
- Whatever's good and doesn't overthink it → Practical Pragmatist
- Somewhere calm where I can actually think → Zen Minimalist

**Q3: Your travel style?**
- Minimal packing, figure it out when I get there → Bold Adventurer
- Researched itinerary, best spots only → Refined Regular
- Somewhere slow, quiet, and restorative → Zen Minimalist
- I scope out the healthy food options in advance → Health Nut
- Road trip — practical, flexible, no fuss → Practical Pragmatist

**Q4: At a party, you're the person who...**
- Works the room, talks to everyone → Bold Adventurer
- Finds the one interesting person and has a real conversation → Refined Regular
- Is perfectly happy leaving after a couple hours → Zen Minimalist
- Brought their own drink because you know what you like → Health Nut
- Helped organize it and is making sure everything runs smoothly → Practical Pragmatist

**Q5: Your relationship with your phone?**
- I try to keep it out of sight as much as possible → Zen Minimalist
- Lots of health and productivity apps → Health Nut
- Always on — staying connected is part of the game → Bold Adventurer
- I researched which apps are actually worth using → Refined Regular
- I use it for what I need, nothing more → Practical Pragmatist

---

## Logic

Each answer maps to one personality. At the end, tally which personality received the most answers. Show that personality as the result with its coffee recommendation.

Tiebreaker: if tied, show the first personality alphabetically (or randomize — decide during build).

---

## Tech Stack

- Next.js (React framework)
- JavaScript
- No backend required — all logic runs client-side

---

## Files

```
quiz-project/
├── REQUIREMENTS.md       ← This file
├── style-preview-1.html  ← Playful style (not selected)
├── style-preview-2.html  ← Minimal style (not selected)
├── style-preview-3.html  ← Bold style (not selected)
└── style-preview-4.html  ← Warm & Cozy style (selected ✓)
```
