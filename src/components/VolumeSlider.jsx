import { useMeditation } from "../context/MeditationContext";

export default function VolumeSlider() {
  const { volume, setVolume } = useMeditation();

  return (
    <div className="settings__group volume">
      <label className="settings__title" htmlFor="volume">
        Volume
      </label>
      <input
        id="volume"
        type="range"
        min="0"
        max="100"
        value={Math.round(volume * 100)}
        onChange={(event) => setVolume(Number(event.target.value) / 100)}
      />
    </div>
  );
}