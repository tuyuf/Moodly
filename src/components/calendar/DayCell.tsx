// Calendar day cell scaffold.

type Props = {
  day: number;
};

const DayCell = ({ day }: Props) => {
  return (
    <div className="flex h-12 items-center justify-center rounded-xl bg-white/60 text-sm text-muted">
      {day}
      {/* TODO: Replace with mood dot indicator. */}
    </div>
  );
};

export default DayCell;
