'use client';

import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, MapPin } from 'lucide-react';

// Tipos de datos
interface Activity {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  date: Date;
  startTime: string;
  endTime: string;
  location?: string;
  type: 'class' | 'assignment' | 'exam' | 'project';
  color?: string;
}

interface Course {
  id: string;
  name: string;
  color: string;
}

interface WeeklyCalendarProps {
  activities: Activity[];
  courses: Course[];
  onActivityClick?: (activity: Activity) => void;
  className?: string;
}

const WeeklyCalendar: React.FC<WeeklyCalendarProps> = ({
  activities = [],
  courses = [],
  onActivityClick,
  className = ''
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Nombres de los días en español
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const monthNames = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];

  // Obtener el inicio y fin de la semana actual
  const getWeekDates = (date: Date) => {
    const start = new Date(date);
    const day = start.getDay();
    const diff = start.getDate() - day;
    start.setDate(diff);
    
    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      weekDates.push(date);
    }
    return weekDates;
  };

  const weekDates = useMemo(() => getWeekDates(currentDate), [currentDate]);

  // Obtener actividades para una fecha específica
  const getActivitiesForDate = (date: Date) => {
    return activities.filter(activity => {
      const activityDate = new Date(activity.date);
      return (
        activityDate.getDate() === date.getDate() &&
        activityDate.getMonth() === date.getMonth() &&
        activityDate.getFullYear() === date.getFullYear()
      );
    });
  };

  // Obtener color del curso
  const getCourseColor = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    return course?.color || '#6B7280';
  };

  // Navegación de semanas
  const goToPreviousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Verificar si es hoy
  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  // Obtener el rango de fechas de la semana
  const getWeekRange = () => {
    const start = weekDates[0];
    const end = weekDates[6];
    
    if (start.getMonth() === end.getMonth()) {
      return `${start.getDate()} - ${end.getDate()} de ${monthNames[start.getMonth()]} ${start.getFullYear()}`;
    } else {
      return `${start.getDate()} de ${monthNames[start.getMonth()]} - ${end.getDate()} de ${monthNames[end.getMonth()]} ${start.getFullYear()}`;
    }
  };

  const handleActivityClick = (activity: Activity) => {
    if (onActivityClick) {
      onActivityClick(activity);
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg ${className}`}>
      {/* Header del calendario */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Calendario Semanal
          </h2>
          <button
            onClick={goToToday}
            className="btn btn-sm btn-outline text-gray-800"
          >
            <Calendar className="w-4 h-4 mr-1" />
            Hoy
          </button>
        </div>
        
        <div className="flex items-center justify-between">
          <button
            onClick={goToPreviousWeek}
            className="btn btn-ghost btn-sm text-gray-800"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <span className="text-lg font-medium text-gray-700">
            {getWeekRange()}
          </span>
          
          <button
            onClick={goToNextWeek}
            className="btn btn-ghost btn-sm text-gray-800"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid del calendario */}
      <div className="grid grid-cols-7 gap-0">
        {/* Headers de los días */}
        {weekDates.map((date, index) => (
          <div
            key={index}
            className={`p-3 text-center border-r border-gray-200 bg-gray-50 ${
              index === 6 ? 'border-r-0' : ''
            }`}
          >
            <div className="text-sm font-medium text-gray-600">
              {dayNames[index]}
            </div>
            <div
              className={`text-lg font-semibold mt-1 ${
                isToday(date)
                  ? 'text-blue-600 bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center mx-auto'
                  : 'text-gray-800'
              }`}
            >
              {date.getDate()}
            </div>
          </div>
        ))}

        {/* Celdas con actividades */}
        {weekDates.map((date, index) => {
          const dayActivities = getActivitiesForDate(date);
          
          return (
            <div
              key={index}
              className={`min-h-32 p-2 border-r border-t border-gray-200 ${
                index === 6 ? 'border-r-0' : ''
              } ${isToday(date) ? 'bg-blue-50' : 'bg-white'}`}
            >
              <div className="space-y-1">
                {dayActivities.map((activity) => (
                  <div
                    key={activity.id}
                    onClick={() => handleActivityClick(activity)}
                    className="cursor-pointer group"
                  >
                    <div
                      className="text-xs p-2 rounded-md shadow-sm border-l-3 hover:shadow-md transition-shadow"
                      style={{
                        borderLeftColor: getCourseColor(activity.courseId),
                        backgroundColor: `${getCourseColor(activity.courseId)}10`
                      }}
                    >
                      <div className="font-medium text-gray-800 truncate">
                        {activity.title}
                      </div>
                      <div className="text-gray-600 text-xs mt-1">
                        {activity.courseName}
                      </div>
                      <div className="flex items-center text-gray-500 text-xs mt-1">
                        <Clock className="w-3 h-3 mr-1" />
                        {activity.startTime} - {activity.endTime}
                      </div>
                      {activity.location && (
                        <div className="flex items-center text-gray-500 text-xs mt-1">
                          <MapPin className="w-3 h-3 mr-1" />
                          {activity.location}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeeklyCalendar;