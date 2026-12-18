import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { SubscribeEvent } from '../../../v1ConvaiConversation/types/SubscribeEvent';

export const AgentsSocketResponse: core.serialization.Schema<
  AgentsSocketResponse.Raw,
  ElevenLabs.agents.SubscribeEvent
> = core.serialization.undiscriminatedUnion([SubscribeEvent]);

export declare namespace AgentsSocketResponse {
  export type Raw = SubscribeEvent.Raw;
}
