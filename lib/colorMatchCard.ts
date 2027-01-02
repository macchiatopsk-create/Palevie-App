import { SITE_HOST } from "./siteConfig";
import type { MatchColor } from "./colorMatchResult";

export function colorMatchCard(better: MatchColor[], worse: MatchColor[]): File {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas unavailable");

  context.fillStyle = "#fff6fa";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.textAlign = "center";
  context.textBaseline = "middle";

  const ink = "#49283d";
  const text = (value: string, y: number, font: string) => {
    context.fillStyle = ink;
    context.font = font;
    context.fillText(value, 540, y);
  };
  const ROW = 390, HEADING = 96, GAP = 48;
  const groups = [
    { title: "Looked better on me", colors: better },
    { title: "Looked worse on me", colors: worse },
  ].filter(group => group.colors.length);
  const groupHeight = (colors: MatchColor[]) => HEADING + Math.ceil(colors.length / 2) * ROW;
  const totalHeight = groups.reduce((sum, group) => sum + groupHeight(group.colors), 0) + (groups.length - 1) * GAP;

  text("My colors", 150, "84px Georgia, serif");
  // Center the groups between the title and the footer.
  let top = 230 + (1690 - 230 - totalHeight) / 2;
  groups.forEach(({ title, colors }) => {
    text(title, top + 40, "bold 46px Georgia, serif");
    colors.forEach(({ label, hex }, index) => {
      const y = top + HEADING + Math.floor(index / 2) * ROW;
      const x = (index % 2 === 0 && index === colors.length - 1) ? 320 : index % 2 === 0 ? 72 : 568;
      context.beginPath();
      context.roundRect(x, y, 440, 296, 26);
      context.fillStyle = hex;
      context.fill();
      context.strokeStyle = "#a48195";
      context.lineWidth = 3;
      context.stroke();

      context.fillStyle = ink;
      context.font = "40px Georgia, serif";
      context.fillText(label, x + 220, y + 340);
    });
    top += groupHeight(colors) + GAP;
  });

  text("Try it on your face, free", 1748, "42px Georgia, serif");
  text(SITE_HOST, 1818, "bold 54px Georgia, serif");

  // Keep the file creation synchronous so navigator.share retains the tap's activation.
  const encoded = canvas.toDataURL("image/png").split(",")[1];
  const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
  return new File([bytes], "palevie-my-colors.png", { type: "image/png" });
}
