import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerChannelPoolAllowanceRequest,
  resellerChannelPoolAllowanceResponse,
} from '../../api/types/ResellerChannelPoolAllowance';
import type { UsageChannel } from './UsageChannel';

export const ResellerChannelPoolAllowance: core.serialization.Schema<
  ResellerChannelPoolAllowance.Raw,
  ElevenLabs.ResellerChannelPoolAllowance
> = resellerChannelPoolAllowanceResponse;

export declare namespace ResellerChannelPoolAllowance {
  export interface Raw {
    channels: UsageChannel.Raw[];
    included_units: number;
  }
}
