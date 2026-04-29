export type Occasion =
  | "normal"
  | "new_month"
  | "anniversary"
  | "birthday"
  | "womens_day"
  | "mothering_sunday"
  | "mothers_day_global"
  | "easter";

export type LetterResult = {
  occasion: Occasion;
  heading: string;
  toLine: string;
  greeting: string;
  body: string;
  closing: string;
};

const recipient = {
  first: "Jane",
  full: "Jane Doe",
  nickname: "Sunshine",
};

function pick<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function monthName(d: Date) {
  return d.toLocaleString("en-US", { month: "long" });
}

function getEasterSunday(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return new Date(year, month - 1, day);
}

function isWomensDay(d: Date) {
  return d.getMonth() === 2 && d.getDate() === 8;
}

function isMotheringSunday(d: Date) {
  const easter = getEasterSunday(d.getFullYear());
  const mothering = new Date(easter);
  mothering.setDate(easter.getDate() - 21);

  return (
    d.getFullYear() === mothering.getFullYear() &&
    d.getMonth() === mothering.getMonth() &&
    d.getDate() === mothering.getDate()
  );
}

function isGlobalMothersDay(d: Date) {
  const month = d.getMonth();
  const day = d.getDate();
  const dow = d.getDay();

  return month === 4 && dow === 0 && day >= 8 && day <= 14;
}

export function detectOccasion(now = new Date()): Occasion {
  const day = now.getDate();
  const month = now.getMonth();

  if (day === 22 && month === 2) return "birthday";
  if (day === 25) return "anniversary";
  if (day === 1) return "new_month";
  if (isWomensDay(now)) return "womens_day";
  if (isMotheringSunday(now)) return "mothering_sunday";
  if (isGlobalMothersDay(now)) return "mothers_day_global";

  return "normal";
}

function normalBody(): { greeting: string; body: string; closing: string } {
  const body = [
    pick([
      "You have this thing where your presence changes the mood.",
      "I like how you move through life: soft when it matters, steady when it counts.",
      "Some people make ordinary days feel warmer. You are one of those people.",
      "You are easy to admire, and even easier to miss.",
    ]),
    "",
    pick([
      "I made this little page because some feelings deserve more than a regular text.",
      "This is a small keepsake, but I wanted it to feel thoughtful.",
      "No heavy speech today. Just a quiet reminder that you matter.",
    ]),
    "",
    "Now come... let's walk down memory lane.",
  ].join("\n");

  return {
    greeting: `Hi ${recipient.first},`,
    body,
    closing: "",
  };
}

function newMonthBody(now: Date): { greeting: string; body: string; closing: string } {
  return {
    greeting: `Hi ${recipient.first},`,
    body: [
      `New month, new softness. I hope ${monthName(now)} meets you kindly.`,
      "",
      "More ease. More wins. More joy without stress.",
      "",
      "Now come... let's walk down memory lane.",
    ].join("\n"),
    closing: `Happy New Month, ${recipient.first}`,
  };
}

function anniversaryBody(): { greeting: string; body: string; closing: string } {
  return {
    greeting: `Dear ${recipient.first},`,
    body: [
      "Another 25th, and this little page still feels like the right kind of dramatic.",
      "",
      "Some connections are worth pausing for. Worth naming gently. Worth keeping with care.",
      "",
      "Now come... memory lane is waiting.",
    ].join("\n"),
    closing: "Happy anniversary",
  };
}

function birthdayBody(): { greeting: string; body: string; closing: string } {
  return {
    greeting: `Dear ${recipient.first},`,
    body: [
      `Happy birthday to you, ${recipient.full}.`,
      "",
      "Today is for joy, good memories, soft celebration, and the kind of peace that stays.",
      "",
      "May this new age bring clarity, laughter, answered prayers, and beautiful surprises.",
      "",
      "Keep shining. Keep smiling. Keep being wonderfully yourself.",
      "",
      "Now come... let's walk down memory lane.",
    ].join("\n"),
    closing: "Happy birthday",
  };
}

function womensDayBody(): { greeting: string; body: string; closing: string } {
  return {
    greeting: `Dear ${recipient.first},`,
    body: [
      "Happy Women's Day.",
      "",
      "Today I celebrate strength, softness, grace, and the quiet courage it takes to keep showing up.",
      "",
      "May you keep rising into every good thing written for you.",
    ].join("\n"),
    closing: "With respect and admiration",
  };
}

function motheringSundayBody(): { greeting: string; body: string; closing: string } {
  return {
    greeting: `Dear ${recipient.first},`,
    body: [
      "Happy Mothering Sunday.",
      "",
      "Today honors tenderness, sacrifice, and the steady kind of care that makes life feel held.",
      "",
      "May every hidden labor of love be rewarded with peace.",
    ].join("\n"),
    closing: "With warmth",
  };
}

function globalMothersDayBody(): { greeting: string; body: string; closing: string } {
  return {
    greeting: `Dear ${recipient.first},`,
    body: [
      "Happy Mother's Day.",
      "",
      "Today celebrates love that nurtures, strength that keeps showing up, and a heart that gives generously.",
      "",
      "May joy find you easily.",
    ].join("\n"),
    closing: "With gratitude",
  };
}

export function buildLetter(now = new Date()): LetterResult {
  const occasion = detectOccasion(now);

  const headingMap: Record<Occasion, string> = {
    normal: "Your letter",
    new_month: "Happy New Month",
    anniversary: "Happy Anniversary",
    birthday: "Happy Birthday",
    womens_day: "Happy Women's Day",
    mothering_sunday: "Happy Mothering Sunday",
    mothers_day_global: "Happy Mother's Day",
    easter: "Happy Easter",
  };

  let pack: { greeting: string; body: string; closing: string };

  if (occasion === "birthday") pack = birthdayBody();
  else if (occasion === "anniversary") pack = anniversaryBody();
  else if (occasion === "womens_day") pack = womensDayBody();
  else if (occasion === "mothering_sunday") pack = motheringSundayBody();
  else if (occasion === "mothers_day_global") pack = globalMothersDayBody();
  else if (occasion === "new_month") pack = newMonthBody(now);
  else pack = normalBody();

  return {
    occasion,
    heading: headingMap[occasion],
    toLine: recipient.full,
    greeting: pack.greeting,
    body: pack.body,
    closing: pack.closing,
  };
}
