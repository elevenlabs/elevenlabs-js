import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { listCallsRequestStage } from '../../../../../../../../api/resources/agents/resources/outboundCampaigns/resources/calls/types/ListCallsRequestStage';

export const ListCallsRequestStage: core.serialization.Schema<
  ListCallsRequestStage.Raw,
  ElevenLabs.agents.outboundCampaigns.calls.ListCallsRequestStage
> = listCallsRequestStage;

export declare namespace ListCallsRequestStage {
  export type Raw = 'queued' | 'sent' | 'delivered' | 'read' | 'replied' | 'failed';
}
