"use client";
import { useState } from "react";
import { events } from "../data";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");

  const [errors, setErrors] = useState<{
    name?: string;
    studentId?: string;
    email?: string;
    selectedEvent?: string;
  }>({});

  const [successEvent, setSuccessEvent] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (name.trim() === "") newErrors.name = "Name is required.";
    if (studentId.trim() === "") newErrors.studentId = "Student ID is required.";
    if (email.trim() === "") newErrors.email = "Email is required.";
    if (selectedEvent === "") newErrors.selectedEvent = "Please select an event.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccessEvent("");
      return;
    }

    setErrors({});
    setSuccessEvent(selectedEvent);
    setName("");
    setStudentId("");
    setEmail("");
    setSelectedEvent("");
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl border bg-white p-6 shadow-lg">
      <h1 className="text-2xl font-bold text-gray-900">Event Registration</h1>
      <p className="mt-1 text-sm text-gray-600">
        Fill in your details to book a seat.
      </p>

      {successEvent && (
        <div className="mt-4 rounded-xl border border-green-300 bg-green-50 p-4 text-sm font-medium text-green-800">
          Registration successful for <span className="font-bold">{successEvent}</span>!
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Naimur Rahman Saad"
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? "border-red-500" : "border-gray-300"
              }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Student ID
          </label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="23-51601-2"
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.studentId ? "border-red-500" : "border-gray-300"
              }`}
          />
          {errors.studentId && (
            <p className="mt-1 text-xs text-red-600">{errors.studentId}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="23-51601@student.aiub.edu"
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? "border-red-500" : "border-gray-300"
              }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Select Event
          </label>
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.selectedEvent ? "border-red-500" : "border-gray-300"
              }`}
          >
            <option value="">-- Choose an event --</option>
            {events
              .filter((ev) => ev.booked < ev.seats)
              .map((ev) => (
                <option key={ev.id} value={ev.title}>
                  {ev.title} ({ev.date})
                </option>
              ))}
          </select>
          {errors.selectedEvent && (
            <p className="mt-1 text-xs text-red-600">{errors.selectedEvent}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Submit Registration
        </button>
      </form>
    </div>
  );
}
