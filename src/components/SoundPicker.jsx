import { useMeditation } from "../context/MeditationContext";

const SOUNDS = [
  {
    id: "tibetan_bowl",
    label: "Campana Tibetana",
    path: "M7 14a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.6 1.5A3.5 3.5 0 0 1 17.5 14H7z M9 17l-1 3 M13 17l-1 3 M17 17l-1 3",
  },
  {
    id: "foresta",
    label: "Foresta",
    path: "M12 3l5 7h-3l4 6H6l4-6H7l5-7z M12 16v5",
  },
    {
    id: "none",
    label: "Silenzio",
    path: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
  },
];

export default function SoundPicker() {
  const { sound, setSound } = useMeditation();

  return (
    <div className="settings__group">
      <h2 className="settings__title">Suono</h2>

      <div className="sounds">
        {SOUNDS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="sound"
            aria-pressed={sound === item.id}
            onClick={() => setSound(item.id)}
          >
            <svg className="sound__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d={item.path} />
            </svg>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}