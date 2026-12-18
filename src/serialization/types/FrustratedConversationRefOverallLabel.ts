import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { frustratedConversationRefOverallLabel } from '../../api/types/FrustratedConversationRefOverallLabel';

export const FrustratedConversationRefOverallLabel: core.serialization.Schema<
  FrustratedConversationRefOverallLabel.Raw,
  ElevenLabs.FrustratedConversationRefOverallLabel
> = frustratedConversationRefOverallLabel;

export declare namespace FrustratedConversationRefOverallLabel {
  export type Raw = 'positive' | 'neutral' | 'negative';
}
