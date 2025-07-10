import React, { useState } from "react";

interface Course {
  id: number;
  name: string;
  sections?: Section[];
}

interface Section {
  id: number;
  name: string;
  activities?: Activity[];
}

interface Activity {
  id: number;
  name: string;
  type: string;
  grade?: number;
}

const CourseAccordion = ({ courses }: { courses: any[] }) => {
  const [openCourseId, setOpenCourseId] = useState<number | null>(null);

  const toggleCourse = (courseId: any) => {
    setOpenCourseId(openCourseId === courseId ? null : courseId);
  };

  const getGradeColor = (grade: any) => {
    if (grade === undefined) return "";
    if (grade >= 90) return "text-green-500";
    if (grade >= 80) return "text-blue-500";
    if (grade >= 70) return "text-yellow-500";
    return "text-red-500";
  };

  const formatGrade = (grade: any) => {
    return grade !== undefined ? `${grade}%` : "N/A";
  };

  return (
    <div>
      {courses?.map((course: any) => (
        <div key={course.id}>
          <div
            onClick={() => toggleCourse(course.id)}
            className="cursor-pointer p-4 border-b"
          >
            <h2 className="text-xl font-semibold">{course.name}</h2>
          </div>
          {openCourseId === course.id && (
            <div className="p-4">
              {course.sections?.map((section: any, index: any) => (
                <div key={section.id} className="mb-4">
                  <h3 className="text-lg font-medium">{section.name}</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {section.activities?.map((activity: any) => (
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