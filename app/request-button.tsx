import { BookingDialog, type Look } from "./booking-dialog";
import { bookingUrl } from "./site-data";

/** Opens the booking window. The calendar link comes from the server. */
export function RequestButton({
  children = "Book a call",
  look = "button",
  place,
}: {
  children?: string;
  look?: Look;
  place: string;
}) {
  return (
    <BookingDialog
      bookingUrl={bookingUrl}
      label={children}
      look={look}
      place={place}
    />
  );
}
