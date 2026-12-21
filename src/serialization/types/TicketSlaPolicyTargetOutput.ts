import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSlaPolicyTargetOutputRequest,
  ticketSlaPolicyTargetOutputResponse,
} from '../../api/types/TicketSlaPolicyTargetOutput';
import type { SlaMetric } from './SlaMetric';
import type { TicketPriority } from './TicketPriority';

export const TicketSlaPolicyTargetOutput: core.serialization.Schema<
  TicketSlaPolicyTargetOutput.Raw,
  ElevenLabs.TicketSlaPolicyTargetOutput
> = ticketSlaPolicyTargetOutputResponse;

export declare namespace TicketSlaPolicyTargetOutput {
  export interface Raw {
    metric: SlaMetric.Raw;
    priority: TicketPriority.Raw | null;
    duration_secs: number;
  }
}
