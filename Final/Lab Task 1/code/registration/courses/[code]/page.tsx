import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

async function CourseDetail({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missingPrereq = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <h1>
        {course.code} - {course.name}
      </h1>
      <p>Code: {course.code}</p>
      <p>Name: {course.name}</p>
      <p>Credits: {course.credits}</p>
      <p>
        Prerequisite:{" "}
        {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
      </p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS} (
        {course.enrolled >= MAX_SEATS
          ? "FULL"
          : `${MAX_SEATS - course.enrolled} seats left`}
        )
      </p>

      {!missingPrereq ? (
        <p style={{ color: "green" }}>Eligible</p>
      ) : (
        <p style={{ color: "red" }}>Not eligible: missing {missingPrereq}</p>
      )}

      <hr />
      <Link href="/registration/courses">Back to Courses</Link>{" "}
      <Link href="/registration/register">Go to Register</Link>
    </div>
  );
}

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CourseDetail params={params} />
    </Suspense>
  );
}
