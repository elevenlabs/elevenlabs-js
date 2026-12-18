import * as core from '../../core';

export const CampaignConversationType = {
  Initial: 'initial',
  Retry: 'retry',
  Callback: 'callback',
  Redirect: 'redirect',
  Inbound: 'inbound',
} as const;

export type CampaignConversationType =
  (typeof CampaignConversationType)[keyof typeof CampaignConversationType];

export const campaignConversationType: core.serialization.Schema<any, CampaignConversationType> =
  core.serialization.enum_(['initial', 'retry', 'callback', 'redirect', 'inbound']);
