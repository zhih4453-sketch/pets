/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenID } from './types';

// Screens
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import RegistrationScreen from './screens/RegistrationScreen';
import HomeOverview from './screens/HomeOverview';
import PetProfileEntry from './screens/PetProfileEntry';
import UploadAvatar from './screens/UploadAvatar';
import HealthReport from './screens/HealthReport';
import PetPassportScreen from './screens/PetPassportScreen';
import MedicalRiskSearch from './screens/MedicalRiskSearch';
import DailyRecordScreen from './screens/DailyRecordScreen';
import ReminderSettings from './screens/ReminderSettings';
import ToxicFoodGuide from './screens/ToxicFoodGuide';
import PetProfileDetail from './screens/PetProfileDetail';
import MedicalRecords from './screens/MedicalRecords';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenID>('splash');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => setCurrentScreen('login')} />;
      case 'login':
        return <LoginScreen onNavigate={setCurrentScreen} />;
      case 'registration':
        return <RegistrationScreen onNavigate={setCurrentScreen} />;
      case 'home':
        return <HomeOverview onNavigate={setCurrentScreen} />;
      case 'profile-entry':
        return <PetProfileEntry onNavigate={setCurrentScreen} />;
      case 'upload-avatar':
        return <UploadAvatar onNavigate={setCurrentScreen} />;
      case 'health-report':
        return <HealthReport onNavigate={setCurrentScreen} />;
      case 'passport':
        return <PetPassportScreen onNavigate={setCurrentScreen} />;
      case 'medical-risk':
        return <MedicalRiskSearch onNavigate={setCurrentScreen} />;
      case 'daily-record':
        return <DailyRecordScreen onNavigate={setCurrentScreen} />;
      case 'reminders':
        return <ReminderSettings onNavigate={setCurrentScreen} />;
      case 'toxic-food':
        return <ToxicFoodGuide onNavigate={setCurrentScreen} />;
      case 'profile-detail':
        return <PetProfileDetail onNavigate={setCurrentScreen} />;
      case 'medical-records':
        return <MedicalRecords onNavigate={setCurrentScreen} />;
      default:
        return <HomeOverview onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="bg-surface min-h-screen text-on-surface font-sans selection:bg-primary/20">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="w-full h-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
