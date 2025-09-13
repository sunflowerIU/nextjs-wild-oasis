"use client";

import { deleteReservation } from "@/_lib/action";
import { useOptimistic } from "react";
import ReservationCard from "./ReservationCard";

function ReservationList({ bookings }) {
  //optimistic booking will quickly delete the booking from ui while the deletion process is still working behind the scene.
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    (currentBookings, bookingId) => {
      return currentBookings.filter((booking) => booking.id != bookingId);
    }
  );

  async function onDelete(bookingId) {
    optimisticDelete(bookingId);
    await deleteReservation(bookingId);
  }

  return (
    <ul className="space-y-6">
      {optimisticBookings.map((booking) => (
        <ReservationCard
          onDelete={onDelete}
          booking={booking}
          key={booking.id}
        />
      ))}
    </ul>
  );
}

export default ReservationList;
