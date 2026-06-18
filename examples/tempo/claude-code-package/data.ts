/**
 * Tempo Mock Data
 * AUTO-GENERATED — replace with API calls in production.
 */

export const ONBOARDING_CARDS = [
{ id: 1, glyph: "◷", title: "One block at a time", body: "Tempo protects a single stretch of deep work. No projects, no tags, no feed — just the thing in front of you." },
  { id: 2, glyph: "❡", title: "Name it, then begin", body: "Pick one task and set a tempo. The screen quiets down to a dial and a name, and gets out of your way." },
  { id: 3, glyph: "✦", title: "Reviewed, never ranked", body: "Finished blocks are logged automatically so you can see your week — calmly, with nothing to compete against." },
];

export const LENGTH_OPTIONS = [
{ id: "short",  minutes: 25, label: "25 min", note: "A quick block" },
  { id: "medium", minutes: 50, label: "50 min", note: "A full focus block" },
  { id: "long",   minutes: 90, label: "90 min", note: "Deep, uninterrupted work" },
];

export const SESSIONS = [
{ id: 1, day: "Today",     label: "Draft the Q3 narrative",      minutes: 50, when: "9:10am", tag: "Writing" },
  { id: 2, day: "Today",     label: "Review pull requests",        minutes: 25, when: "8:25am", tag: "Code"    },
  { id: 3, day: "Yesterday", label: "Outline onboarding revamp",   minutes: 90, when: "4:40pm", tag: "Design"  },
  { id: 4, day: "Yesterday", label: "Read the research memo",      minutes: 50, when: "11:05am", tag: "Reading" },
  { id: 5, day: "Yesterday", label: "Sketch the dial states",      minutes: 25, when: "9:30am", tag: "Design"  },
  { id: 6, day: "Mon, Jun 16", label: "Write the launch post",     minutes: 90, when: "2:15pm", tag: "Writing" },
];

export const WEEK_STATS = [
{ day: "Mon", minutes: 90,  label: "M" },
  { day: "Tue", minutes: 165, label: "T" },
  { day: "Wed", minutes: 50,  label: "W" },
  { day: "Thu", minutes: 140, label: "T" },
  { day: "Fri", minutes: 75,  label: "F" },
  { day: "Sat", minutes: 0,   label: "S" },
  { day: "Sun", minutes: 0,   label: "S" },
];

export const TAG_TOTALS = [
{ tag: "Writing", minutes: 230, blocks: 3 },
  { tag: "Design",  minutes: 165, blocks: 4 },
  { tag: "Code",    minutes: 100, blocks: 2 },
  { tag: "Reading", minutes: 75,  blocks: 1 },
];

export const SETTINGS_GROUPS = [
{
    id: "focus", title: "Focus",
    rows: [
      { id: "default-length", label: "Default focus length", kind: "stepper", value: "50 min", note: "Pre-filled when you open the timer" },
      { id: "break-length",   label: "Break length",         kind: "stepper", value: "10 min", note: "Suggested after each block" },
    ],
  },
  {
    id: "feedback", title: "Sound & feel",
    rows: [
      { id: "sound",   label: "Completion sound", kind: "toggle", value: true,  note: "A soft chime when a block ends" },
      { id: "haptics", label: "Haptics",          kind: "toggle", value: true,  note: "A gentle buzz at start and finish" },
    ],
  },
  {
    id: "appearance", title: "Appearance",
    rows: [
      { id: "theme",         label: "Theme",         kind: "select", value: "Dusk", note: "Light mode is coming later" },
      { id: "notifications", label: "Notifications", kind: "toggle", value: false, note: "Only when a block completes — never reminders" },
    ],
  },
];

