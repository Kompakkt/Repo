import { IInstitution, IPerson, IPublicProfile, IStrippedUserData } from '@kompakkt/common';

export const getAvailableFullName = ({
  user,
  profile,
  agent,
  fallbackName,
}: {
  user: IStrippedUserData | null | undefined;
  profile: IPublicProfile | null | undefined;
  agent: IPerson | IInstitution | null | undefined;
  fallbackName: string | undefined;
}) => {
  if (profile?.type === 'organization' && profile.displayName) {
    return profile.displayName;
  }

  // If displayName and fullname are the same, only show one, otherwise show both
  if (profile?.displayName === user?.fullname && profile?.displayName !== undefined) {
    return profile.displayName;
  }

  // Agent fallback
  if (!profile && !user) {
    if (!agent) return fallbackName ?? '';
    if ('prename' in agent) return `${agent.prename} ${agent.name}`;
    return agent.name;
  }

  return [user?.fullname, profile?.displayName].filter(v => v !== undefined).join(' | ');
};
