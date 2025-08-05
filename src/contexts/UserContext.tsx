import React, { createContext, useContext, useState } from 'react';

interface User {
  name: string;
  location: string;
  crops: string[];
  farmSize: string;
  phone: string;
}

interface UserContextType {
  user: User | null;
  updateUser: (userData: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>({
    name: 'Rajesh Kumar',
    location: 'Nagpur, Maharashtra',
    crops: ['Wheat', 'Cotton', 'Sugarcane'],
    farmSize: '5 acres',
    phone: '+91 98765 43210',
  });

  const updateUser = (userData: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...userData } : userData as User);
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};