import * as core from '../../core';

export const CampaignStatus = {
  Draft: 'draft',
  Active: 'active',
  Paused: 'paused',
  Stopping: 'stopping',
  Stopped: 'stopped',
  Completed: 'completed',
  Failed: 'failed',
  Attention: 'attention',
} as const;

export type CampaignStatus = (typeof CampaignStatus)[keyof typeof CampaignStatus];

export const campaignStatus: core.serialization.Schema<any, CampaignStatus> =
  core.serialization.enum_([
    'draft',
    'active',
    'paused',
    'stopping',
    'stopped',
    'completed',
    'failed',
    'attention',
  ]);
