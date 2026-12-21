import * as core from '../../core';
import { ClientEvent, clientEvent } from './ClientEvent';
import { FileInputConfig, fileInputConfig } from './FileInputConfig';
import { DtmfInputConfig, dtmfInputConfig } from './DtmfInputConfig';
import { BackgroundSoundConfig, backgroundSoundConfig } from './BackgroundSoundConfig';

export interface ConversationConfigOutput {
  /** If enabled audio will not be processed and only text will be used, use to avoid audio pricing. */
  textOnly?: boolean;
  /** The maximum duration of a conversation in seconds */
  maxDurationSeconds?: number;
  /** How many seconds before the maximum duration the agent tells the user the conversation is about to end. Must be less than max_duration_seconds. Null disables the warning. */
  maxDurationWarningSeconds?: number;
  /** The events that will be sent to the client */
  clientEvents?: ClientEvent[];
  fileInput?: FileInputConfig;
  /** Enable real-time monitoring of conversations via WebSocket */
  monitoringEnabled?: boolean;
  /** The events that will be sent to monitoring connections. */
  monitoringEvents?: ClientEvent[];
  /** Configure DTMF (keypad) input collection during phone calls */
  dtmfInputSettings?: DtmfInputConfig;
  backgroundSound?: BackgroundSoundConfig;
  /** When enabled and knowledge base content is present, the LLM is instructed to report which sources it used. */
  sourceAttribution?: boolean;
}
/**
 * zurg schema for the ConversationConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationConfigOutput: core.serialization.Schema<any, ConversationConfigOutput> =
  core.serialization.object({
    textOnly: core.serialization.property('text_only', core.serialization.boolean().optional()),
    maxDurationSeconds: core.serialization.property(
      'max_duration_seconds',
      core.serialization.number().optional(),
    ),
    maxDurationWarningSeconds: core.serialization.property(
      'max_duration_warning_seconds',
      core.serialization.number().optional(),
    ),
    clientEvents: core.serialization.property(
      'client_events',
      core.serialization.list(core.serialization.lazy(() => clientEvent)).optional(),
    ),
    fileInput: core.serialization.property(
      'file_input',
      core.serialization.lazy(() => fileInputConfig).optional(),
    ),
    monitoringEnabled: core.serialization.property(
      'monitoring_enabled',
      core.serialization.boolean().optional(),
    ),
    monitoringEvents: core.serialization.property(
      'monitoring_events',
      core.serialization.list(core.serialization.lazy(() => clientEvent)).optional(),
    ),
    dtmfInputSettings: core.serialization.property(
      'dtmf_input_settings',
      core.serialization.lazy(() => dtmfInputConfig).optional(),
    ),
    backgroundSound: core.serialization.property(
      'background_sound',
      core.serialization.lazy(() => backgroundSoundConfig).optional(),
    ),
    sourceAttribution: core.serialization.property(
      'source_attribution',
      core.serialization.boolean().optional(),
    ),
  });
export const conversationConfigOutputResponse = conversationConfigOutput;
export const conversationConfigOutputRequest = conversationConfigOutput;
