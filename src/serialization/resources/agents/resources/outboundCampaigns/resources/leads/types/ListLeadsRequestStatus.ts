import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { listLeadsRequestStatus } from '../../../../../../../../api/resources/agents/resources/outboundCampaigns/resources/leads/types/ListLeadsRequestStatus';

export const ListLeadsRequestStatus: core.serialization.Schema<
  ListLeadsRequestStatus.Raw,
  ElevenLabs.agents.outboundCampaigns.leads.ListLeadsRequestStatus
> = listLeadsRequestStatus;

export declare namespace ListLeadsRequestStatus {
  export type Raw = 'in_progress' | 'finished';
}
