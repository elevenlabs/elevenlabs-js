import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSlaPolicyTargetInputRequest,
  ticketSlaPolicyTargetInputResponse,
} from '../../api/types/TicketSlaPolicyTargetInput';
import type { SlaMetric } from './SlaMetric';
import type { TicketPriority } from './TicketPriority';

export const TicketSlaPolicyTargetInput: core.serialization.Schema<
  TicketSlaPolicyTargetInput.Raw,
  ElevenLabs.TicketSlaPolicyTargetInput
> = ticketSlaPolicyTargetInputResponse;

export declare namespace TicketSlaPolicyTargetInput {
  export interface Raw {
    metric: SlaMetric.Raw;
    priority?: TicketPriority.Raw | null;
    duration_secs: number;
  }
}
