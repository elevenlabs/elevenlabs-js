import * as core from '../../core';
import { SystemToolConfigInput, systemToolConfigInput } from './SystemToolConfigInput';

/**
 * System tools a conversational agent can be given.

Deliberately not named ConversationalBuiltInTools: BuiltInToolsInput and
BuiltInToolsOutput are part of the public API spec and the generated SDKs.
 */
export interface BuiltInToolsInput {
  /** The transfer to agent tool */
  transferToAgent?: SystemToolConfigInput;
  /** The update state tool */
  updateState?: SystemToolConfigInput;
  /** The end call tool */
  endCall?: SystemToolConfigInput;
  /** The language detection tool */
  languageDetection?: SystemToolConfigInput;
  /** The transfer to number tool */
  transferToNumber?: SystemToolConfigInput;
  /** The skip turn tool */
  skipTurn?: SystemToolConfigInput;
  /** The play DTMF tool */
  playKeypadTouchTone?: SystemToolConfigInput;
  /** The voicemail detection tool ends the call when voicemail is detected. It can leave a spoken message before hanging up, run a saved tool after the call ends, or do both. */
  voicemailDetection?: SystemToolConfigInput;
}
/**
 * zurg schema for the BuiltInToolsInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const builtInToolsInput: core.serialization.Schema<any, BuiltInToolsInput> =
  core.serialization.object({
    transferToAgent: core.serialization.property(
      'transfer_to_agent',
      core.serialization.lazy(() => systemToolConfigInput).optional(),
    ),
    updateState: core.serialization.property(
      'update_state',
      core.serialization.lazy(() => systemToolConfigInput).optional(),
    ),
    endCall: core.serialization.property(
      'end_call',
      core.serialization.lazy(() => systemToolConfigInput).optional(),
    ),
    languageDetection: core.serialization.property(
      'language_detection',
      core.serialization.lazy(() => systemToolConfigInput).optional(),
    ),
    transferToNumber: core.serialization.property(
      'transfer_to_number',
      core.serialization.lazy(() => systemToolConfigInput).optional(),
    ),
    skipTurn: core.serialization.property(
      'skip_turn',
      core.serialization.lazy(() => systemToolConfigInput).optional(),
    ),
    playKeypadTouchTone: core.serialization.property(
      'play_keypad_touch_tone',
      core.serialization.lazy(() => systemToolConfigInput).optional(),
    ),
    voicemailDetection: core.serialization.property(
      'voicemail_detection',
      core.serialization.lazy(() => systemToolConfigInput).optional(),
    ),
  });
export const builtInToolsInputResponse = builtInToolsInput;
export const builtInToolsInputRequest = builtInToolsInput;
