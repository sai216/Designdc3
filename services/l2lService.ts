
import { TrackType, Discipline, L2LProvider, L2LTeam, L2LOffering } from '../types';

export const COMMERCE_TIERS = {
  TIER_1: { id: 'tier_1', maxWeeks: 6, requiredCompletions: 0 },
  TIER_2: { id: 'tier_2', maxWeeks: 12, requiredCompletions: 3 },
  TIER_3: { id: 'tier_3', maxWeeks: 26, requiredCompletions: 2 }
};

export const LEARNING_TIERS = {
  TIER_1: { id: 'tier_1', maxDuration: '1 week', requiredCompletions: 0 },
  TIER_2: { id: 'tier_2', maxDuration: '10 days', requiredCompletions: 1 },
  TIER_3: { id: 'tier_3', maxDuration: '3 weeks', requiredCompletions: 1 },
  TIER_4: { id: 'tier_4', maxDuration: '1 month', requiredCompletions: 1 },
  TIER_5: { id: 'tier_5', maxDuration: '8 weeks', requiredCompletions: 5 }
};

export const validateProviderForLearning = (provider: L2LProvider): { valid: boolean; reason?: string } => {
  if (provider.phase < 4 && provider.age < 22) {
    return { valid: false, reason: 'Must be Juice Node Phase 4 or 22+ to lead knowledge nodes.' };
  }
  return { valid: true };
};

export const validateCommerceRequirements = (provider: L2LProvider): boolean => {
  const totalExp = provider.yearsInternship + provider.yearsNonInternship;
  return (
    provider.discipline === Discipline.Web3Dev &&
    provider.yearsInternship >= 2 &&
    provider.yearsNonInternship >= 3 &&
    totalExp >= 5
  );
};

export const validateTeam = (team: L2LTeam): { valid: boolean; reason?: string } => {
  if (!team.usesFullStack) return { valid: false, reason: 'Must use Assurative / Juice Node Full-Stack Platform.' };

  const totalMembers = team.developers.length + 1; // Devs + PM
  
  // Rule: 3 devs + 1 PM = 4 people OR 3 people total if PM is full-stack lead
  if (team.projectManager.discipline === Discipline.FullstackDev) {
    if (totalMembers < 3) return { valid: false, reason: 'Min 3 Juice Nodes required when PM is Lead.' };
  } else {
    if (team.developers.length < 3) return { valid: false, reason: 'Min 3 developers + 1 project manager Juice Node cluster required.' };
  }

  // Rule: Cannot hire Web3 developers individually
  const hasWeb3 = team.developers.some(d => d.discipline === Discipline.Web3Dev);
  if (hasWeb3 && team.developers.length < 3) {
    return { valid: false, reason: 'Verified Web3 Juice Nodes cannot be hired individually.' };
  }

  return { valid: true };
};

export const calculateCommerceTier = (provider: L2LProvider): string => {
  if (provider.commerceCompletions >= 5) return 'tier_3';
  if (provider.commerceCompletions >= 3) return 'tier_2';
  return 'tier_1';
};

export const calculateLearningTier = (provider: L2LProvider): string => {
  if (provider.learningCompletions >= 8) return 'tier_5';
  if (provider.learningCompletions >= 3) return 'tier_4';
  if (provider.learningCompletions >= 2) return 'tier_3';
  if (provider.learningCompletions >= 1) return 'tier_2';
  return 'tier_1';
};

export const isOfferingAvailable = (offering: L2LOffering): { available: boolean; reason?: string } => {
  if (offering.type === TrackType.Commerce && offering.team) {
    const teamCheck = validateTeam(offering.team);
    if (!teamCheck.valid) return { available: false, reason: teamCheck.reason };
    
    // Check if team members are qualified for this tier
    const allMembers = [...offering.team.developers, offering.team.projectManager];
    const teamQualified = allMembers.every(m => {
      const currentTier = calculateCommerceTier(m);
      const tierOrder = ['tier_1', 'tier_2', 'tier_3'];
      return tierOrder.indexOf(currentTier) >= tierOrder.indexOf(offering.tier);
    });

    if (!teamQualified) return { available: false, reason: 'Juice Node cluster not qualified for this settlement tier.' };
    return { available: true };
  }

  if (offering.type === TrackType.Learning && offering.instructor) {
    const instructorCheck = validateProviderForLearning(offering.instructor);
    if (!instructorCheck.valid) return { available: false, reason: instructorCheck.reason };

    const currentTier = calculateLearningTier(offering.instructor);
    const tierOrder = ['tier_1', 'tier_2', 'tier_3', 'tier_4', 'tier_5'];
    if (tierOrder.indexOf(currentTier) < tierOrder.indexOf(offering.tier)) {
      return { available: false, reason: `Lead Juice Node only qualified for ${currentTier} knowledge assets.` };
    }
    return { available: true };
  }

  return { available: false, reason: 'Invalid node configuration.' };
};
