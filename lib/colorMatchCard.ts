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

  const groups = [better, worse].filter(colors => colors.length);
  const groupHeight = (colors: MatchColor[]) => Math.ceil(colors.length / 2) * 420;
  const totalHeight = groups.reduce((sum, colors) => sum + groupHeight(colors), 0) + (groups.length - 1) * 54;
  let top = (1740 - totalHeight) / 2;

  groups.forEach((colors, groupIndex) => {
    colors.forEach(({ label, hex }, index) => {
      const y = top + Math.floor(index / 2) * 420;
      const x = (index % 2 === 0 && index === colors.length - 1) ? 320 : index % 2 === 0 ? 72 : 568;
      context.beginPath();
      context.roundRect(x, y, 440, 324, 26);
      context.fillStyle = hex;
      context.fill();
      context.strokeStyle = "#a48195";
      context.lineWidth = 3;
      context.stroke();

      context.fillStyle = "#49283d";
      context.font = "40px Georgia, serif";
      context.fillText(label, x + 220, y + 373);
    });
    top += groupHeight(colors) + 54;
    if (groupIndex < groups.length - 1) {
      context.fillStyle = "#dec5d2";
      context.fillRect(72, top - 40, 936, 2);
    }
  });

  context.fillStyle = "#49283d";
  context.font = "46px Georgia, serif";
  context.fillText("palevie.com", 540, 1760);

  // Keep the file creation synchronous so navigator.share retains the tap's activation.
  const encoded = canvas.toDataURL("image/png").split(",")[1];
  const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
  return new File([bytes], "palevie-my-colors.png", { type: "image/png" });
}
