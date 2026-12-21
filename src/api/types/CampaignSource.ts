import * as core from '../../core';

export const CampaignSource = {
  Ui: 'ui',
  Api: 'api',
} as const;

export type CampaignSource = (typeof CampaignSource)[keyof typeof CampaignSource];

export const campaignSource: core.serialization.Schema<any, CampaignSource> =
  core.serialization.enum_(['ui', 'api']);
