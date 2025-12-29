import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { getActivitiesByGrade } from './config/activities';
import { GRADES } from './config/grades';
import { globalStyles } from './styles/animations';
import GradeSelector from './components/GradeSelector';
import Hub from './components/Hub';
import GameSession from './components/GameSession';

const GradeSelectorWrapper = () => {
  const navigate = useNavigate();
  return <GradeSelector grades={GRADES} onGradeSelect={(gradeId) => navigate(`/grade/${gradeId}`)} />;
};

const HubWrapper = () => {
  const navigate = useNavigate();
  const { gradeId } = useParams();
  const activities = getActivitiesByGrade(gradeId);
  const grade = GRADES.find(g => g.id === gradeId);
  
  return (
    <Hub 
      activities={activities} 
      gradeName={`${grade?.icon} ${grade?.title}`}
      onActivitySelect={(id) => navigate(`/grade/${gradeId}/activity/${id}`)}
      onBackToGrades={() => navigate('/')}
    />
  );
};

const KidsLearningHub = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4 relative overflow-hidden">
        <style>{globalStyles}</style>
        <Routes>
          <Route path="/" element={<GradeSelectorWrapper />} />
          <Route path="/grade/:gradeId" element={<HubWrapper />} />
          <Route path="/grade/:gradeId/activity/:gameId" element={<GameSession />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default KidsLearningHub;
