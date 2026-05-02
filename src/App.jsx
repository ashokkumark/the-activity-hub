import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { getActivitiesByGrade } from './config/activities';
import { GRADES } from './config/grades';
import { BOARD_GAMES } from './config/boardGames';
import { globalStyles } from './styles/animations';
import { ProfileProvider, useProfile } from './context/ProfileContext';
import GradeSelector from './components/GradeSelector';
import GradePicker from './components/GradePicker';
import Hub from './components/Hub';
import BoardGamesHub from './components/BoardGamesHub';
import ComprehensionHub from './components/ComprehensionHub';
import WorldExplorerHub from './components/WorldExplorerHub';
import ExplorerSession from './components/ExplorerSession';
import { EXPLORER_GAMES } from './config/explorerGames';
import { countriesData } from './data/countriesData';
import { capitalsData } from './data/capitalsData';
import { usStatesData } from './data/usStatesData';
import { continentsData } from './data/continentsData';
import { oceansData } from './data/oceansData';
import GameSession from './components/GameSession';
import MemoryMatch from './components/MemoryMatch';
import TicTacToe from './components/TicTacToe';
import SnakesAndLadders from './components/SnakesAndLadders';
import ProfileSelector from './components/ProfileSelector';
import ProfilePage from './components/ProfilePage';

const GradeSelectorWrapper = () => {
  const navigate = useNavigate();
  return (
    <GradeSelector
      onGradesClick={() => navigate('/grades')}
      onBoardGamesClick={() => navigate('/boardgames')}
      onReadingClick={() => navigate('/comprehension')}
      onExplorerClick={() => navigate('/explorer')}
    />
  );
};

const EXPLORER_DATA = {
  flags: countriesData,
  capitals: capitalsData,
  usstates: usStatesData,
  continents: continentsData,
  oceans: oceansData,
};

const ExplorerSessionWrapper = () => {
  const navigate = useNavigate();
  const { gameId } = useParams();
  const game = EXPLORER_GAMES.find(g => g.id === gameId);
  const data = EXPLORER_DATA[gameId];
  if (!game || !data) return <div>Game not found</div>;
  return (
    <ExplorerSession
      gameType={gameId}
      data={data}
      title={game.title}
      icon={game.icon}
      onBack={() => navigate('/explorer')}
    />
  );
};

const GradePickerWrapper = () => {
  const navigate = useNavigate();
  return (
    <GradePicker
      grades={GRADES}
      onGradeSelect={(gradeId) => navigate(`/grade/${gradeId}`)}
    />
  );
};

const BoardGamesHubWrapper = () => {
  return <BoardGamesHub games={BOARD_GAMES} />;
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

const AppContent = () => {
  const { activeProfile } = useProfile();
  if (!activeProfile) return <ProfileSelector />;
  return (
    <Routes>
      <Route path="/" element={<GradeSelectorWrapper />} />
      <Route path="/grades" element={<GradePickerWrapper />} />
      <Route path="/boardgames" element={<BoardGamesHubWrapper />} />
      <Route path="/grade/:gradeId" element={<HubWrapper />} />
      <Route path="/grade/:gradeId/activity/:gameId" element={<GameSession />} />
      <Route path="/boardgame/memory-match" element={<MemoryMatch />} />
      <Route path="/boardgame/snakes-and-ladders" element={<SnakesAndLadders />} />
      <Route path="/boardgame/tic-tac-toe" element={<TicTacToe />} />
      <Route path="/comprehension" element={<ComprehensionHub />} />
      <Route path="/comprehension/activity/:gameId" element={<GameSession />} />
      <Route path="/explorer" element={<WorldExplorerHub />} />
      <Route path="/explorer/:gameId" element={<ExplorerSessionWrapper />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
};

const KidsLearningHub = () => {
  return (
    <BrowserRouter>
      <ProfileProvider>
      <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-pink-200 to-purple-300 p-4 relative overflow-hidden">
        <style>{globalStyles}</style>
        <AppContent />
      </div>
      </ProfileProvider>
    </BrowserRouter>
  );
};

export default KidsLearningHub;
