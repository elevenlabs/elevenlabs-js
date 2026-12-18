import * as core from '../../core';

export const CampaignVariant = {
  Simple: 'simple',
  Advanced: 'advanced',
} as const;

export type CampaignVariant = (typeof CampaignVariant)[keyof typeof CampaignVariant];

export const campaignVariant: core.serialization.Schema<any, CampaignVariant> =
  core.serialization.enum_(['simple', 'advanced']);
