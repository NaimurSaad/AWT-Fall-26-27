import Link from "next/link";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
    id: number;
    title: string;
    category: string;
    date: string;
    venue: string;
    seats: number;
    booked: number;
};

export default function EventCard({ event }: { event: Event }) {
    const isFull = event.booked >= event.seats;

    return (
        <div className="rounded-xl border bg-white p-5 shadow transition hover:shadow-xl">
            <CategoryBadge category={event.category} />

            <h3 className="mt-3 text-lg font-bold text-gray-900">{event.title}</h3>
            <p className="mt-1 text-sm text-gray-600">Date: {event.date}</p>
            <p className="text-sm text-gray-600">Venue: {event.venue}</p>

            <SeatsBar booked={event.booked} seats={event.seats} />

            {isFull ? (
                <button
                    disabled
                    className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:bg-gray-300 disabled:text-gray-600 disabled:cursor-not-allowed"
                >
                    Sold out
                </button>
            ) : (
                <Link
                    href="/techfest/register"
                    className="mt-4 block w-full rounded-lg bg-blue-600 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
                >
                    Book
                </Link>
            )}
        </div>
    );
}