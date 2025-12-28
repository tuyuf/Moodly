// Calendar month grid scaffold.
import DayCell from "./DayCell";

const MonthGrid = () => {
  return (
    <div className="grid grid-cols-7 gap-2">
      {/* TODO: Render proper month structure with mood dots, no stats. */}
      {Array.from({ length: 28 }).map((_, index) => (
        <DayCell key={index} day={index + 1} />
      ))}
    </div>
  );
};

export default MonthGrid;
