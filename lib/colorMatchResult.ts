import { DRAPE_PAIRS, type DrapeState } from "./drapingState";

export type MatchColor = { label: string; hex: string };

export function colorMatchResult(session: DrapeState) {
  const better: MatchColor[] = [];
  const worse: MatchColor[] = [];
  const alternatives: MatchColor[] = [];
  session.picks.slice(0, session.step).forEach((pick, index) => {
    if (!pick) return;
    const { colors } = DRAPE_PAIRS[index];
    if (pick.assessment === "better") {
      better.push(colors[pick.index]);
    } else {
      worse.push(colors[pick.index]);
      alternatives.push(colors[1 - pick.index]);
    }
  });
  const names = (colors: MatchColor[]) =>
    new Intl.ListFormat("en", { type: "conjunction" }).format(colors.map(color => color.label.toLowerCase()));
  const headline = better.length ? `You liked ${names(better)} on you.`
    : worse.length ? `You marked ${names(worse)} as looking worse on you.`
    : "It’s okay to be unsure.";
  return { better, worse, alternatives, headline };
}
