import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  topicDiscoverySettingsRequest,
  topicDiscoverySettingsResponse,
} from '../../api/types/TopicDiscoverySettings';

export const TopicDiscoverySettings: core.serialization.Schema<
  TopicDiscoverySettings.Raw,
  ElevenLabs.TopicDiscoverySettings
> = topicDiscoverySettingsResponse;

export declare namespace TopicDiscoverySettings {
  export interface Raw {}
}
