'use client';

import { UserProvider } from '@/context/UserContext';
import React from 'react';

export default function ClientProvider({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>;
}
