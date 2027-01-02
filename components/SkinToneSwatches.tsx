import styles from "./SkinToneSwatches.module.css";

const backgrounds = ["#F1D4BC", "#E4BA98", "#C68D68", "#A86B4D", "#784B39", "#483026"];

export default function SkinToneSwatches({ color, clear = false }: { color: string; clear?: boolean }) {
  return <figure className={styles.figure}>
    <figcaption>Swatch on six illustrated skin tones</figcaption>
    <div className={styles.scale} aria-hidden="true">
      {backgrounds.map(background => <span key={background} style={{ background }}>
        <i className={clear ? styles.clear : undefined} style={clear ? undefined : { background: color }} />
      </span>)}
    </div>
    <div className={styles.labels}><span>Light</span><span>Deep</span></div>
  </figure>;
}
