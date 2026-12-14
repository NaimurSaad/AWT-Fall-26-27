import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestHomePage() {
    const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
    const availableSeats = events.reduce((sum, e) => sum + (e.seats - e.booked), 0);
    const featured = events.slice(0, 3);

    return (
        <div className="space-y-8">
            <section className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-2xl p-10 text-white">
                <h1 className="text-4xl md:text-5xl font-bold">AIUB Tech Fest 2026</h1>
                <p className="mt-3 max-w-xl text-sky-100">
                    Join coding contests, hands-on workshops, and project showcases across campus.
                </p>
                <Link
                    href="/techfest/register"
                    className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-sky-50"
                >
                    Register now
                </Link>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">Total Events</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">{events.length}</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">Total Seats</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">{totalSeats}</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">Available Seats</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">{availableSeats}</p>
                </div>
            </section>

            <section>
                <h2 className="mb-4 text-2xl font-bold text-gray-900">Featured Events</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featured.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            </section>
        </div>
    );
}