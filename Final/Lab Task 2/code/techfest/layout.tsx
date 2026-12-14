import Link from "next/link";

export default function TechFestLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="flex justify-between items-center bg-slate-900 text-white px-6 py-4">
                <Link href="/techfest" className="text-lg font-bold">
                    AIUB Tech Fest 2026
                </Link>
                <div className="flex gap-6 text-sm font-medium">
                    <Link href="/techfest" className="hover:text-sky-400">
                        Home
                    </Link>
                    <Link href="/techfest/events" className="hover:text-sky-400">
                        Events
                    </Link>
                    <Link href="/techfest/register" className="hover:text-sky-400">
                        Register
                    </Link>
                </div>
            </nav>
            <main className="mx-auto max-w-6xl p-6">{children}</main>
        </div>
    );
}