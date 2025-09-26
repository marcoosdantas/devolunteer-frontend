import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type UserType = 'ONG' | 'VOLUNTEER' | null;

interface User {
  id: string;
  email: string; 
  userType: UserType;
}

interface AuthContextType {
  user: User | null;
  login: (id: string, email: string, userType: UserType) => void; 
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    
    const storedUser = localStorage.getItem('deVolunteerUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    
    if (user) {
      localStorage.setItem('deVolunteerUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('deVolunteerUser');
    }
  }, [user]);

  
  const login = (id: string, email: string, userType: UserType) => {
    if (userType) {
      setUser({ id, email, userType });
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
