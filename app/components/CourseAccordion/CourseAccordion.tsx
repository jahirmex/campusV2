
import React, { useState } from "react";

interface Activity {
  id: number;
  name: string;
  type: string;
  grade?: number;
}

interface Section {
  id: number;
  name: string;
  activities?: Activity[];
}

interface Course {
  id: number;
  name: string;
  sections?: Section[];
}

interface CourseAccordionProps {
  courses: Course[];
}

const CourseAccordion: React.FC<CourseAccordionProps> = ({ courses }) => {
  const [openCourseId, setOpenCourseId] = useState<number | null>(null);

  const toggleCourse = (courseId: number) => {
    setOpenCourseId(openCourseId === courseId ? null : courseId);
  };

  const getGradeColor = (grade?: number) => {
    if (grade === undefined) return "";
    if (grade >= 90) return "text-green-500";
    if (grade >= 80) return "text-blue-500";
    if (grade >= 70) return "text-yellow-500";
    return "text-red-500";
  };

  const formatGrade = (grade?: number) => {
    return grade !== undefined ? `${grade}%` : "N/A";
  };

  return (
    <div>
      {courses?.map((course) => (
        <div key={course.id}>
          <div
            onClick={() => toggleCourse(course.id)}
            className="cursor-pointer p-4 border-b"
          >
            <h2 className="text-xl font-semibold">{course.name}</h2>
          </div>
          {openCourseId === course.id && (
            <div className="p-4">
              {course.sections?.map((section) => (
                <div key={section.id} className="mb-4">
                  <h3 className="text-lg font-medium">{section.name}</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {section.activities?.map((activity) => (
                      <div
                        key={activity.id}
                        className={`p-4 border rounded-lg ${getGradeColor(
                          activity.grade
                        )}`}
                      >
                        <p className="font-semibold">{activity.name}</p>
                        <p className="text-sm">{activity.type}</p>
                        <p className="text-base">{formatGrade(activity.grade)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CourseAccordion;