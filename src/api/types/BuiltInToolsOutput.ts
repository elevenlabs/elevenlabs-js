import * as core from '../../core';
import { SystemToolConfigOutput, systemToolConfigOutput } from './SystemToolConfigOutput';

/**
 * System tools a conversational agent can be given.

Deliberately not named ConversationalBuiltInTools: BuiltInToolsInput and
BuiltInToolsOutput are part of the public API spec and the generated SDKs.
 */
export interface BuiltInToolsOutput {
  /** The transfer to agent tool */
  transferToAgent?: SystemToolConfigOutput;
  /** The update state tool */
  updateState?: SystemToolConfigOutput;
  /** The end call tool */
  endCall?: SystemToolConfigOutput;
  /** The language detection tool */
  languageDetection?: SystemToolConfigOutput;
  /** The transfer to number tool */
  transferToNumber?: SystemToolConfigOutput;
  /** The skip turn tool */
  skipTurn?: SystemToolConfigOutput;
  /** The play DTMF tool */
  playKeypadTouchTone?: SystemToolConfigOutput;
  /** The voicemail detection tool ends the call when voicemail is detected. It can leave a spoken message before hanging up, run a saved tool after the call ends, or do both. */
  voicemailDetection?: SystemToolConfigOutput;
}
/**
 * zurg schema for the BuiltInToolsOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const builtInToolsOutput: core.serialization.Schema<any, BuiltInToolsOutput> =
  core.serialization.object({
    transferToAgent: core.serialization.property(
      'transfer_to_agent',
      core.serialization.lazy(() => systemToolConfigOutput).optional(),
    ),
    updateState: core.serialization.property(
      'update_state',
      core.serialization.lazy(() => systemToolConfigOutput).optional(),
    ),
    endCall: core.serialization.property(
      'end_call',
      core.serialization.lazy(() => systemToolConfigOutput).optional(),
    ),
    languageDetection: core.serialization.property(
      'language_detection',
      core.serialization.lazy(() => systemToolConfigOutput).optional(),
    ),
    transferToNumber: core.serialization.property(
      'transfer_to_number',
      core.serialization.lazy(() => systemToolConfigOutput).optional(),
    ),
    skipTurn: core.serialization.property(
      'skip_turn',
      core.serialization.lazy(() => systemToolConfigOutput).optional(),
    ),
    playKeypadTouchTone: core.serialization.property(
      'play_keypad_touch_tone',
      core.serialization.lazy(() => systemToolConfigOutput).optional(),
    ),
    voicemailDetection: core.serialization.property(
      'voicemail_detection',
      core.serialization.lazy(() => systemToolConfigOutput).optional(),
    ),
  });
export const builtInToolsOutputResponse = builtInToolsOutput;
export const builtInToolsOutputRequest = builtInToolsOutput;
