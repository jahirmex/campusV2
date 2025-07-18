import React from 'react';
import WelcomeCard from '../components/WelcomeCard/WelcomeCard';
import NavigationMenu from '../components/NavigationMenu/NavigationMenu';
import Calendar from '../components/Calendar/Calendar';
import CoursesList from '../components/CourseList/CourseList';
import CourseCarousel from '../components/CourseCarousel/CourseCarousel';
import CourseActivities from '../components/CourseActivities/CourseActivities';
import type { ViewType } from '../types/ActiveSections';

interface CampusDashboardProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

const CampusDashboard: React.FC<CampusDashboardProps> = ({ currentView, setCurrentView }) => {
  return (
    <div className="min-h-4/5  p-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna izquierda */}
          <div className="lg:col-span-1 space-y-6">
            <WelcomeCard />
            <NavigationMenu currentView={currentView} setCurrentView={setCurrentView} />
            <CourseCarousel/>
            {/* <CompletedCourses />
            <AvailableCourses /> */}
          </div>
          
          {/* Columna central */}
          <div className="lg:col-span-2 space-y-6">
            <CoursesList />
            <Calendar />
            <CourseActivities />
          </div>
          
          {/* Columna derecha */}
          <div className="lg:col-span-1 space-y-6">
            {/* <Calendar /> */}
            {/* <RecentActivities /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampusDashboard;