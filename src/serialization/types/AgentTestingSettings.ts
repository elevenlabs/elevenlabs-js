import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentTestingSettingsRequest,
  agentTestingSettingsResponse,
} from '../../api/types/AgentTestingSettings';
import type { AttachedTestModel } from './AttachedTestModel';

export const AgentTestingSettings: core.serialization.Schema<
  AgentTestingSettings.Raw,
  ElevenLabs.AgentTestingSettings
> = agentTestingSettingsResponse;

export declare namespace AgentTestingSettings {
  export interface Raw {
    attached_tests?: AttachedTestModel.Raw[] | null;
  }
}
