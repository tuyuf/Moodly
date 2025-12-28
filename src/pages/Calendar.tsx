// Calendar page scaffold.
import MonthGrid from "../components/calendar/MonthGrid";

const Calendar = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-ink">Calendar</h1>
      <MonthGrid />
    </div>
  );
};

export default Calendar;
