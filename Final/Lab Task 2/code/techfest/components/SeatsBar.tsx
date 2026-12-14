export default function SeatsBar({ booked, seats, }: {
    booked: number;
    seats: number;
}) {
    const percent = Math.round((booked / seats) * 100);
    const isFull = booked >= seats;

    return (
        <div className="mt-3">
            <div className="mb-1 flex justify-between text-xs text-gray-600">
                <span>
                    {booked} / {seats} seats
                </span>
                <span className={isFull ? "font-semibold text-red-600" : "text-gray-600"}>
                    {isFull ? "Full" : `${seats - booked} left`}
                </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-gray-200">
                <div
                    className={`h-2.5 rounded-full ${isFull ? "bg-red-500" : "bg-blue-600"}`}
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
}