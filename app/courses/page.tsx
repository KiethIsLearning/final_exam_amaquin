import CourseCard, { LoadSummary, SearchBox } from "@/components/CourseCard";

const courses = [
  { id: "cpe331", code: "CPE331", title: "Digital and Data Communications", units: 3 },
  { id: "cpepe361/sd", code: "CPEPE361/SD", title: "Software Development 1", units: 3 },
  { id: "cpe361", code: "CPE361", title: "Logic Circuits and Design", units: 3 },
  { id: "cpe333", code: "CPE333", title: "Basic Occupational and Safety Hazards", units: 3 },
];

export default function CoursesPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl p-4 sm:p-8">
      <h1 className="mb-1 text-2xl font-bold text-[#800000] sm:text-3xl">
        CIT-U Course Load Planner
      </h1>
      <p className="mb-6 text-sm font-semibold text-[#b8860b]">
        Computer Engineering · Tap a course to enroll or drop
      </p>
      <LoadSummary />
      <SearchBox />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            code={course.code}
            title={course.title}
            units={course.units}
          />
        ))}
      </div>
    </main>
  );
}