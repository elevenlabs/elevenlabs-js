import * as core from '../../core';
import { RecipientDeliveryCounts, recipientDeliveryCounts } from './RecipientDeliveryCounts';

export interface CampaignSummaryCounts {
  leads: number;
  /** Leads that won't be called again. */
  terminalLeads: number;
  /** Attention items not yet resolved. */
  openAttention: number;
  /** How many messages reached each stage; set when getting one message campaign. */
  delivery?: RecipientDeliveryCounts;
}
/**
 * zurg schema for the CampaignSummaryCounts model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignSummaryCounts: core.serialization.Schema<any, CampaignSummaryCounts> =
  core.serialization.object({
    leads: core.serialization.number(),
    terminalLeads: core.serialization.property('terminal_leads', core.serialization.number()),
    openAttention: core.serialization.property('open_attention', core.serialization.number()),
    delivery: core.serialization.lazy(() => recipientDeliveryCounts).optional(),
  });
export const campaignSummaryCountsResponse = campaignSummaryCounts;
export const campaignSummaryCountsRequest = campaignSummaryCounts;
