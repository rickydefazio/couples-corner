'use client';

import { createContext, ReactNode, useContext } from 'react';

import { Tables } from '@/database.types';
import { getDaysUntilNextAnniversary } from '@/lib/utils';

interface ProfileContext {
  relationshipStartDate: string;
  profileId: string | null;
  daysUntilNextAnniversary: number;
}

const ProfileContext = createContext<ProfileContext | null>(null);

export type ProfileData = Pick<
  Tables<'profiles'>,
  'id' | 'relationship_start_date' | 'has_library_access'
>;

export function ProfileProvider({
  children,
  profile,
}: {
  children: ReactNode;
  profile: ProfileData | null;
}) {
  const relationshipStartDate =
    profile?.relationship_start_date || new Date().toISOString().split('T')[0];
  const profileId = profile?.id || '';

  const daysUntilNextAnniversary = getDaysUntilNextAnniversary(
    relationshipStartDate
  );

  const value = {
    relationshipStartDate,
    profileId,
    daysUntilNextAnniversary,
  };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export const useProfileContext = () => {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }

  return context;
};
