import React, { createContext, useContext, useState } from 'react';
import { UserRole } from '../types';

interface AuthRoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  userName: string;
  userLocation: string;
  farmDetails: {
    herd_size: number;
    daily_yield_liters: number;
    feed_type_in_use: string;
  };
  hasPermission: (permission: string) => boolean;
}

const AuthRoleContext = createContext<AuthRoleContextType | undefined>(undefined);

export const AuthRoleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('Farmer');

  const farmDetails = {
    herd_size: 14,
    daily_yield_liters: 185,
    feed_type_in_use: 'Cattle Feed Pellets (BIS Type II) + Maize Silage'
  };

  const hasPermission = (permission: string): boolean => {
    switch (permission) {
      case 'view_regional_analytics':
        return ['Cooperative', 'Authority', 'Admin'].includes(role);
      case 'manage_batches':
        return ['Supplier', 'Admin'].includes(role);
      case 'view_vet_clinical_notes':
        return ['Veterinarian', 'Admin', 'Cooperative'].includes(role);
      case 'execute_tests':
        return ['Farmer', 'Technician', 'Veterinarian', 'Admin'].includes(role);
      case 'simulate_sensors':
        return true; // Available in demo for presentation
      default:
        return true;
    }
  };

  const getUserDetails = () => {
    switch (role) {
      case 'Farmer':
        return { name: 'Ramesh Patil', location: 'Satara, Maharashtra' };
      case 'Veterinarian':
        return { name: 'Dr. Sunita Kulkarni (B.V.Sc)', location: 'District Polyclinic, Pune' };
      case 'Cooperative':
        return { name: 'Vikram Jadhav (Quality Head)', location: 'Mahanand Dairy Federation' };
      case 'Authority':
        return { name: 'Dr. P. K. Sharma (DAHD Inspector)', location: 'Regional Feed Testing Directorate' };
      case 'Supplier':
        return { name: 'Rajesh Agro Feed Mills', location: 'MIDC Industrial Area, Sangli' };
      case 'Technician':
        return { name: 'Sanjay More (Field QA)', location: 'Baramati Milk Collection Route #4' };
      case 'Admin':
        return { name: 'Prashant Admin', location: 'FeedSure Central Console' };
    }
  };

  const user = getUserDetails();

  return (
    <AuthRoleContext.Provider
      value={{
        role,
        setRole,
        userName: user.name,
        userLocation: user.location,
        farmDetails,
        hasPermission
      }}
    >
      {children}
    </AuthRoleContext.Provider>
  );
};

export const useAuthRole = () => {
  const context = useContext(AuthRoleContext);
  if (!context) {
    throw new Error('useAuthRole must be used within an AuthRoleProvider');
  }
  return context;
};
