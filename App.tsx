
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { Page } from './types';
import DashboardPage from './pages/DashboardPage';
import { ThemeProvider } from './contexts/ThemeContext';
import ForeignEmployeesPage from './pages/ForeignEmployeesPage';
import IraqiEmployeesPage from './pages/IraqiEmployeesPage';
import TerminatedEmployeesPage from './pages/TerminatedEmployeesPage';
import LettersPage from './pages/LettersPage';
import VisitorsPage from './pages/VisitorsPage';
import SettingsPage from './pages/SettingsPage';
import { useMockData } from './hooks/useMockData';


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const { foreignEmployees, iraqiEmployees, terminatedForeign, terminatedIraqi, letters, visitors } = useMockData();

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage foreignEmployees={foreignEmployees} iraqiEmployees={iraqiEmployees} />;
      case 'foreign-employees':
        return <ForeignEmployeesPage employees={foreignEmployees} />;
      case 'iraqi-employees':
        return <IraqiEmployeesPage employees={iraqiEmployees} />;
      case 'terminated-foreign':
        return <TerminatedEmployeesPage employees={terminatedForeign} title="Terminated Foreign Employees" />;
      case 'terminated-iraqi':
        return <TerminatedEmployeesPage employees={terminatedIraqi} title="Terminated Iraqi Employees" />;
      case 'letters':
        return <LettersPage letters={letters} />;
      case 'visitors':
        return <VisitorsPage visitors={visitors} />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage foreignEmployees={foreignEmployees} iraqiEmployees={iraqiEmployees} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="flex h-screen bg-theme-bg-primary">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <div className="flex flex-col flex-1 w-full">
          <Header currentPage={currentPage} />
          <main className="h-full overflow-y-auto">
            <div className="container px-6 mx-auto grid py-8">
              {renderPage()}
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
