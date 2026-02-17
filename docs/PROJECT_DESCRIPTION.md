# Syncro — Consent-Based Availability Engine

## 1. Core Philosophy: "Consent-Based Availability"

The system moves away from "shared calendars" toward an **Availability Engine**. It is built on the principle that **you own your time**, and others only see what you explicitly permit based on their relationship to you.

### The Identity Layers (Tags)

Instead of a single calendar, your schedule is filtered through **Tags** (e.g., Work, School, Family).

- **Context Switcher:** A top-level UI toggle that allows you to "clock out." Switching to the "Work" tag highlights professional tasks and desaturates personal ones, helping you psychologically separate life areas.
- **Trust-Based Masking:** Different tags see different levels of detail.
  - **High Trust (Family):** Sees event titles, locations, and real-time status.
  - **Low Trust (Work/Acquaintances):** Sees "Busy," "Offline," or even "Available" (hiding private events entirely).

---

## 2. Advanced Scheduling Logic

The app doesn't just show "Free/Busy"; it manages the **perception** of your time.

- **The "Information Leak" Protector:** To prevent pattern-tracking (e.g., "He's always busy at 3 PM on Tuesdays"), the app uses **Padding & Fuzzy Timing** for lower-trust groups.
- **Buffer Zones (Travel & Prep):** The system automatically calculates "Transition Blocks" before and after physical events.
  - **To you:** These are "Travel to Gym" or "Prep for Presentation."
  - **To others:** These are merged into the "Busy" block so you aren't booked immediately before or after a commitment.
- **The Urgency Protocol:** Requests can be sent with an **Importance Value** (Low, Medium, Urgent). An "Urgent" request can bypass standard filters to alert the user, but this is governed by a **"Break Glass" cost** to prevent abuse.
- **Siloed Presence:** Your "Online" status is restricted to the specific group you are interacting with. Being active in a "Family" chat does not make you appear "Online" to your "Work" circle.

---

## 3. UI/UX: The Visual Hierarchy

Visual cues replace traditional text-heavy lists to reduce cognitive load.

- **Visual Gravity:** High-importance tasks are Glow/Bold/Bright. Low-importance or "Masked" tasks are Faded/Desaturated/Greyed out.
- **The Incognito Preview (Privacy Simulator):** A critical feature that allows you to view your own calendar through the eyes of a specific person or tag. It shows you exactly what "The Mask" is hiding.
- **Focus List:** A vertical, distilled feed of only the highest-priority "Glowing" tasks across all life areas.

---

## 4. Solving the "Empty Restaurant" (Network Effect)

The barrier to entry is solved by allowing coordination with "Outsiders" who don't have the app.

- **Temporary Guest Profiles:** When an Admin proposes a date, they can send a link to an outsider.
- **Lightweight RSVP:** The outsider receives a temporary web-view for that specific event only. They can mark "Available" or "Unavailable" without needing to create a full account.
- **The Bridge:** This allows the "Availability Engine" to function even with a mixed group of users and non-users, while serving as a natural onboarding path for new members.

---

## 5. Monetization & Sustainability

- **Freemium:** Basic grouping and calendar sync are free; advanced privacy masks and multiple "Active Hour" curtains are paid.
- **B2B Ethical Licensing:** Focusing on companies that prioritize employee mental health and work-life balance.
- **Marketplace Integration:** A "Book" button within events to handle logistics (tickets, tables) via affiliate commission.
- **AI Power-Ups:** Using AI to generate "Privacy Reports" and auto-resolve scheduling conflicts based on learned priorities.
