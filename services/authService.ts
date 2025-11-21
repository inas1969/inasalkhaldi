export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'pro' | 'enterprise';
  storageUsed: number;
  storageLimit: number;
}

export const checkAuth = async (): Promise<boolean> => {
  const token = localStorage.getItem('authToken');
  if (!token) return false;
  
  try {
    // Simulate token validation
    const userData = localStorage.getItem('userData');
    return !!userData;
  } catch {
    return false;
  }
};

export const login = async (email: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        const user: User = {
          id: '1',
          name: 'Ahmed Mohamed',
          email: email,
          plan: 'pro',
          storageUsed: 1.2,
          storageLimit: 10
        };
        
        localStorage.setItem('authToken', 'mock-jwt-token');
        localStorage.setItem('userData', JSON.stringify(user));
        resolve(user);
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1500);
  });
};

export const logout = (): void => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
};

export const getCurrentUser = (): User | null => {
  const userData = localStorage.getItem('userData');
  return userData ? JSON.parse(userData) : null;
};

export const register = async (name: string, email: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (name && email && password) {
        const user: User = {
          id: '1',
          name: name,
          email: email,
          plan: 'free',
          storageUsed: 0,
          storageLimit: 2
        };
        
        localStorage.setItem('authToken', 'mock-jwt-token');
        localStorage.setItem('userData', JSON.stringify(user));
        resolve(user);
      } else {
        reject(new Error('Registration incomplete'));
      }
    }, 1500);
  });
};