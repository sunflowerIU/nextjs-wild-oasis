import { getBookedDatesByCabinId, getSettings } from "@/_lib/data-service";
import DateSelector from "./DateSelector";
import ReservationForm from "./ReservationForm";
import { auth } from "@/_lib/auth";
import LoginMessage from "./LoginMessage";

async function Reservation({ cabin }) {
  // await new Promise((res) => setTimeout(res, 4000));
  const [bookedDates, settings] = await Promise.all([
    await getBookedDatesByCabinId(cabin.id),
    getSettings(),
  ]);

  const session = await auth();
  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-[400px] mb-10 text-accent-400">
      <DateSelector
        cabin={cabin}
        bookedDates={bookedDates}
        settings={settings}
      />
      {session?.user ? (
        <ReservationForm cabin={cabin} user={session.user} />
      ) : (
        <LoginMessage />
      )}
    </div>
  );
}

export default Reservation;
