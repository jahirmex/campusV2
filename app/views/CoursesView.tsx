'use client';
import CourseList from "../components/CourseList/CourseList";
import CourseGrid from "../components/CourseGrid/CourseGrid";

export default function CoursesView() {
  return (
    <div className="p-4 sm:p-6">
      {/* Header con breadcrumb */}
      {/* <div className="mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">Mis cursos</h1>
      </div> */}
      {/* Contenido principal */}
      {/* <CourseList/> */}
      <CourseGrid/>
    </div>
  );
}