import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, auth } from '../firebase';
import { User } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Providing a mock user by default to make the app accessible without login
  const [user, setUser] = useState<any>({
    uid: 'guest-user',
    displayName: 'Guest Patient',
    email: 'guest@medlink.ai',
    photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=guest`,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // We keep the listener in case we want to support real login later, 
    // but we default to the guest user above.
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
