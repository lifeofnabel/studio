# **App Name**: Dualis

## Core Features:

- User Authentication: Secure login via a diagonal split screen with two roles: “Her” and “Him.” Each role has its own account, color theme, and personal data.
- Countdown Dashboard: Fullscreen countdown timers for upcoming exams. Color-coded: Pink → Her, Blue → Him, Purple → Shared. Minimal, distraction-free design. Edit button to manage events.
- Event Management: Add, edit, delete exam dates. Assign ownership: Her / Him / Shared. Events stored centrally and synced in real time.
- Real-Time Chat: 1:1 messaging (future-proofed for groups). Message states: Sent, Delivered, Read. Read receipts supported. Database design must allow expansion to group chats later.
- Chat Settings: Choose between three chat themes (CSS-based). Notification modes: Off, Always, Keyword-only. Keyword list examples: “dringend”, “uni”, “bitte”.
- Push Notifications: Real-time push for new messages. Must work on desktop and mobile browsers. On iOS: delivered via PWA added to home screen (Apple requirement). Keyword filtering handled server-side. Push only sent to recipients, never to sender.
- Data Persistence: Collections: users, threads, threads/{threadId}/messages, threads/{threadId}/readState, events, devices. Requirements: Group-ready chat schema (memberUids array). Multiple devices per user. Secure Firestore rules.
- Notification Importance Suggestions: Gemini / Genkit will be used for optional notification importance suggestions. The LLM will use a tool to help suggest possible important notifications for the user.
- Smart Filtering Ideas: Gemini / Genkit will be used for optional smart filtering ideas. The LLM will use a tool to help filter content based on smart ideas.

## Style Guidelines:

- Clean, modern layout.
- Strong focus on readability.
- Diagonal split login screen.
- Font: PT Sans. Warm, humanist sans-serif for both headings and body.
- Minimal icons for: Events, Chat, Settings
- Subtle transitions and micro-interactions. No flashy effects — calm and focused.