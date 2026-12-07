import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <div>
      <h1>AIUB Course Registration</h1>
      <p>Welcome, {student.name}!</p>

      <h2>Student Info</h2>
      <p>Name: {student.name}</p>
      <p>ID: {student.id}</p>
      <p>Completed Courses: {student.completed.join(", ")}</p>

      <hr />

      <h2>Registration Rules</h2>
      <p>1. No duplicate: Cannot take a course already registered.</p>
      <p>2. Prerequisite: Must have passed all prerequisites.</p>
      <p>3. Seat limit: Maximum {MAX_SEATS} students per course.</p>
      <p>4. Credit limit: Maximum {MAX_CREDITS} credits.</p>

      <hr />

      <Link href="/registration/register">
        <button>Start Registration</button>
      </Link>
    </div>
  );
}
