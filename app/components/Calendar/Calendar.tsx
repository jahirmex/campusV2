'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useSession } from 'next-auth/react';
import { ChevronLeft, ChevronRight, Calendar, Clock, MapPin, Grid3X3, Rows3 } from 'lucide-react';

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

interface CalendarProps {
  activities: Activity[];
  courses: Course[];
  onActivityClick?: (activity: Activity) => void;
  className?: string;
}

const HybridCalendar: React.FC<CalendarProps> = ({
  activities = [],
  courses = [],
  onActivityClick,
  className = ''
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');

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

  // Obtener todas las fechas del mes
  const getMonthDates = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    
    // Primer día del mes
    const firstDay = new Date(year, month, 1);
    // Último día del mes (no se usa, solo para referencia)
    
    // Primer domingo de la vista (puede ser del mes anterior)
    const start = new Date(firstDay);
    start.setDate(firstDay.getDate() - firstDay.getDay());
    
    // Generar todas las fechas para completar 6 semanas (42 días)
    const monthDates = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      monthDates.push(date);
    }
    
    return monthDates;
  };

  const weekDates = useMemo(() => getWeekDates(currentDate), [currentDate]);
  const monthDates = useMemo(() => getMonthDates(currentDate), [currentDate]);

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

  // Navegación
  const goToPrevious = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'week') {
      newDate.setDate(currentDate.getDate() - 7);
    } else {
      newDate.setMonth(currentDate.getMonth() - 1);
    }
    setCurrentDate(newDate);
  };

  const goToNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'week') {
      newDate.setDate(currentDate.getDate() + 7);
    } else {
      newDate.setMonth(currentDate.getMonth() + 1);
    }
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

  // Verificar si la fecha pertenece al mes actual (para vista mensual)
  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  // Obtener el rango de fechas
  const getDateRange = () => {
    if (viewMode === 'week') {
      const start = weekDates[0];
      const end = weekDates[6];
      
      if (start.getMonth() === end.getMonth()) {
        return `${start.getDate()} - ${end.getDate()} de ${monthNames[start.getMonth()]} ${start.getFullYear()}`;
      } else {
        return `${start.getDate()} de ${monthNames[start.getMonth()]} - ${end.getDate()} de ${monthNames[end.getMonth()]} ${start.getFullYear()}`;
      }
    } else {
      return `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }
  };

  const handleActivityClick = (activity: Activity) => {
    if (onActivityClick) {
      onActivityClick(activity);
    }
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'week' ? 'month' : 'week');
  };

  const dates = viewMode === 'week' ? weekDates : monthDates;

  return (
    <div className={`bg-white rounded-lg shadow-lg ${className}`}>
      {/* Header del calendario */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Calendario {viewMode === 'week' ? 'Semanal' : 'Mensual'}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={toggleViewMode}
              className="btn btn-sm btn-outline text-gray-800"
            >
              {viewMode === 'week' ? (
                <>
                  <Grid3X3 className="w-4 h-4 mr-1" />
                  Mensual
                </>
              ) : (
                <>
                  <Rows3 className="w-4 h-4 mr-1" />
                  Semanal
                </>
              )}
            </button>
            <button
              onClick={goToToday}
              className="btn btn-sm btn-outline text-gray-800"
            >
              <Calendar className="w-4 h-4 mr-1" />
              Hoy
            </button>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <button
            onClick={goToPrevious}
            className="btn btn-ghost btn-sm text-gray-800"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <span className="text-lg font-medium text-gray-700">
            {getDateRange()}
          </span>
          
          <button
            onClick={goToNext}
            className="btn btn-ghost btn-sm text-gray-800"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid del calendario */}
      <div className={`grid grid-cols-7 gap-0 ${viewMode === 'month' ? 'grid-rows-7' : ''}`}>
        {/* Headers de los días */}
        {dayNames.map((dayName, index) => (
          <div
            key={index}
            className={`p-3 text-center border-r border-gray-200 bg-gray-50 ${
              index === 6 ? 'border-r-0' : ''
            }`}
          >
            <div className="text-sm font-medium text-gray-600">
              {dayName}
            </div>
          </div>
        ))}

        {/* Celdas con actividades */}
        {dates.map((date, index) => {
          const dayActivities = getActivitiesForDate(date);
          const isWeekView = viewMode === 'week';
          const shouldShowDate = isWeekView || index >= 7;
          if (!shouldShowDate) return null;
          const adjustedIndex = isWeekView ? index : index - 7;
          return (
            <div
              key={index}
              className={`${
                isWeekView ? 'min-h-32' : 'min-h-24'
              } p-2 border-r border-t border-gray-200 ${
                (adjustedIndex + 1) % 7 === 0 ? 'border-r-0' : ''
              } ${
                isToday(date)
                  ? 'bg-blue-50'
                  : viewMode === 'month' && !isCurrentMonth(date)
                  ? 'bg-gray-50'
                  : 'bg-white'
              }`}
            >
              {/* Número del día */}
              {viewMode === 'month' && (
                <div className="mb-1">
                  <span
                    className={`text-sm font-medium ${
                      isToday(date)
                        ? 'text-blue-600 bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center'
                        : !isCurrentMonth(date)
                        ? 'text-gray-400'
                        : 'text-gray-800'
                    }`}
                  >
                    {date.getDate()}
                  </span>
                </div>
              )}
              {/* Número del día para vista semanal */}
              {viewMode === 'week' && (
                <div className="mb-2">
                  <span
                    className={`text-lg font-semibold ${
                      isToday(date)
                        ? 'text-blue-600 bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center'
                        : 'text-gray-800'
                    }`}
                  >
                    {date.getDate()}
                  </span>
                </div>
              )}
              {/* Actividades */}
              <div className="space-y-1">
                {dayActivities.slice(0, isWeekView ? 10 : 3).map((activity) => (
                  <div
                    key={activity.id}
                    onClick={() => handleActivityClick(activity)}
                    className="cursor-pointer group"
                  >
                    <div
                      className={`text-xs p-${isWeekView ? '2' : '1'} rounded-md shadow-sm border-l-3 hover:shadow-md transition-shadow`}
                      style={{
                        borderLeftColor: getCourseColor(activity.courseId),
                        backgroundColor: `${getCourseColor(activity.courseId)}10`
                      }}
                    >
                      <div className="font-medium text-gray-800 truncate">
                        {activity.title}
                      </div>
                      {isWeekView && (
                        <>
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
                        </>
                      )}
                      {!isWeekView && (
                        <div className="text-gray-500 text-xs">
                          {activity.startTime}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {dayActivities.length > (isWeekView ? 10 : 3) && (
                  <div className="text-xs text-gray-500 text-center py-1">
                    +{dayActivities.length - (isWeekView ? 10 : 3)} más
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Datos de ejemplo para demostración
const ExampleCalendar = () => {
  const { data: session } = useSession();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCalendarData = async () => {
      if (!session?.user?.email) return;
      setLoading(true);
      try {
        const API_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL;
        const MOODLE_URL = process.env.NEXT_PUBLIC_MOODLE_URL;
        const MOODLE_TOKEN = '58b7fbc4aa2818b5890bce156d666c51';
        const DIRECTUS_TOKEN = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN;

        // 1. Obtener los ids de los cursos (id_moodle) del usuario
        const directusRes = await fetch(
          `${API_URL}/items/Inscripciones?fields=curso_id.Titulo.id_moodle,curso_id.Titulo.titulo&filter[usuario_id][usuario][_eq]=${session.user.email}`,
          {
            headers: { 'Authorization': `Bearer ${DIRECTUS_TOKEN}` }
          }
        );
        const directusData = await directusRes.json();
        const idMoodleArr = (directusData.data || [])
          .map((item: { curso_id?: { Titulo?: { id_moodle?: string } } }) => item.curso_id?.Titulo?.id_moodle)
          .filter((id: string | undefined) => !!id);
        const courseNames = (directusData.data || [])
          .map((item: { curso_id?: { Titulo?: { id_moodle?: string; titulo?: string } } }) => ({ id: item.curso_id?.Titulo?.id_moodle, name: item.curso_id?.Titulo?.titulo }));
        // 2. Consultar Moodle para obtener eventos de todos los cursos
        let allEvents: {
          id?: number;
          name?: string;
          courseid?: string;
          timestart?: number;
          timeduration?: number;
          location?: string;
          eventtype?: string;
        }[] = [];
        for (const id of idMoodleArr) {
          const moodleRes = await fetch(`${MOODLE_URL}/webservice/rest/server.php?wstoken=${MOODLE_TOKEN}&wsfunction=core_calendar_get_calendar_monthly_view&moodlewsrestformat=json&courseid=${id}&year=${new Date().getFullYear()}&month=${new Date().getMonth() + 1}`);
          const moodleData = await moodleRes.json();
          if (moodleData.events && Array.isArray(moodleData.events)) {
            allEvents = allEvents.concat(moodleData.events.map((ev: {
              id?: number;
              name?: string;
              timestart?: number;
              timeduration?: number;
              location?: string;
              eventtype?: string;
            }) => ({ ...ev, courseid: id })));
          }
        }
        // 3. Mapear los eventos a la estructura de Activity
        const colorPalette = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#6366F1', '#EC4899', '#F43F5E'];
        const courseColorMap: Record<string, string> = {};
        courseNames.forEach((c: { id: string; name: string }, idx: number) => {
          if (c.id) courseColorMap[c.id] = colorPalette[idx % colorPalette.length];
        });
        setCourses(courseNames.filter((c: { id: string }) => c.id).map((c: { id: string; name: string }) => ({ id: c.id, name: c.name, color: courseColorMap[c.id] })));
        setActivities(
          allEvents.map((ev) => {
            const start = new Date((ev.timestart ?? 0) * 1000);
            const end = new Date(((ev.timestart ?? 0) + (ev.timeduration ?? 3600)) * 1000);
            // Validar tipo permitido sin usar 'any'
            const allowedTypes = ['class', 'assignment', 'exam', 'project'] as const;
            type AllowedType = typeof allowedTypes[number];
            const isAllowedType = (type: unknown): type is AllowedType =>
              typeof type === 'string' && allowedTypes.includes(type as AllowedType);
            const eventType: Activity['type'] = isAllowedType(ev.eventtype)
              ? ev.eventtype as AllowedType
              : 'project';
            return {
              id: ev.id?.toString() || '',
              title: ev.name || '',
              courseId: ev.courseid?.toString() || '',
              courseName: courseNames.find((c: { id: string }) => c.id?.toString() === ev.courseid?.toString())?.name || '',
              date: start,
              startTime: start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              endTime: end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              location: ev.location || '',
              type: eventType,
              color: typeof courseColorMap[ev.courseid?.toString() || ''] === 'string' ? courseColorMap[ev.courseid?.toString() || ''] : '#3B82F6',
            };
          })
        );
      } catch {
        setActivities([]);
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCalendarData();
  }, [session]);

  if (loading) return <div className="p-8 text-center text-gray-500">Cargando calendario...</div>;

  return (
    <div className="">
      <HybridCalendar
        activities={activities}
        courses={courses}
        className="w-full"
      />
    </div>
  );
};

export default ExampleCalendar;