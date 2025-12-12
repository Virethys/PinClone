import { MOODS, Mood } from '@/types/MoodBoardZ';
import { cn } from '@/lib/utils';

interface MoodFilterProps {
  selectedMood: Mood | null;
  onMoodChange: (mood: Mood | null) => void;
}

export const MoodFilter = ({ selectedMood, onMoodChange }: MoodFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onMoodChange(null)}
        className={cn(
          "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
          !selectedMood
            ? "border-foreground bg-foreground text-background"
            : "border-border bg-card hover:bg-secondary"
        )}
      >
        All Moods
      </button>
      {MOODS.map((mood) => (
        <button
          key={mood.value}
          onClick={() => onMoodChange(selectedMood === mood.value ? null : mood.value)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border flex items-center gap-2",
            selectedMood === mood.value
              ? "border-foreground bg-foreground text-background"
              : "border-border bg-card hover:bg-secondary"
          )}
        >
          <span
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: mood.color }}
          />
          {mood.label}
        </button>
      ))}
    </div>
  );
};
