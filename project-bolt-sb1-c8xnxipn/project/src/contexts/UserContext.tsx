import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface NegotiationProfile {
  id: string;
  name: string;
  email: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  style: 'collaborative' | 'competitive' | 'accommodating' | 'avoiding' | 'compromising';
  strengths: string[];
  weaknesses: string[];
  experience: number; // years
  industry: string;
  role: string;
  completedAssessment: boolean;
  trainingProgress: {
    [moduleId: string]: {
      completed: boolean;
      score: number;
      lastAccessed: string;
    };
  };
  simulationHistory: Array<{
    id: string;
    scenario: string;
    score: number;
    feedback: string;
    date: string;
  }>;
}

interface UserContextType {
  profile: NegotiationProfile | null;
  updateProfile: (updates: Partial<NegotiationProfile>) => void;
  saveProgress: (moduleId: string, score: number) => void;
  addSimulationResult: (result: any) => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [profile, setProfile] = useState<NegotiationProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load profile from localStorage on mount
    const savedProfile = localStorage.getItem('negotiationProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
    setIsLoading(false);
  }, []);

  const updateProfile = (updates: Partial<NegotiationProfile>) => {
    const updatedProfile = profile ? { ...profile, ...updates } : null;
    setProfile(updatedProfile);
    if (updatedProfile) {
      localStorage.setItem('negotiationProfile', JSON.stringify(updatedProfile));
    }
  };

  const saveProgress = (moduleId: string, score: number) => {
    if (!profile) return;
    
    const updatedProfile = {
      ...profile,
      trainingProgress: {
        ...profile.trainingProgress,
        [moduleId]: {
          completed: score >= 70,
          score,
          lastAccessed: new Date().toISOString(),
        },
      },
    };
    
    setProfile(updatedProfile);
    localStorage.setItem('negotiationProfile', JSON.stringify(updatedProfile));
  };

  const addSimulationResult = (result: any) => {
    if (!profile) return;
    
    const updatedProfile = {
      ...profile,
      simulationHistory: [...profile.simulationHistory, result],
    };
    
    setProfile(updatedProfile);
    localStorage.setItem('negotiationProfile', JSON.stringify(updatedProfile));
  };

  return (
    <UserContext.Provider
      value={{
        profile,
        updateProfile,
        saveProgress,
        addSimulationResult,
        isLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};