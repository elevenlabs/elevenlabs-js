import * as core from '../../core';
import { TurnEagerness, turnEagerness } from './TurnEagerness';
import { SpellingPatience, spellingPatience } from './SpellingPatience';
import { TurnModel, turnModel } from './TurnModel';
import {
  SoftTimeoutConfigWorkflowOverride,
  softTimeoutConfigWorkflowOverride,
} from './SoftTimeoutConfigWorkflowOverride';

export interface TurnConfigWorkflowOverride {
  /** Maximum wait time for the user's reply before re-engaging the user */
  turnTimeout?: number;
  /** How long the agent will wait for the user to start the conversation if the first message is empty. If not set, uses the regular turn_timeout. */
  initialWaitTime?: number;
  /** Maximum wait time since the user last spoke before terminating the call */
  silenceEndCallTimeout?: number;
  /** Controls how eager the agent is to respond. Low = less eager (waits longer), Standard = default eagerness, High = more eager (responds sooner) */
  turnEagerness?: TurnEagerness;
  /** Controls if the agent should be more patient when user is spelling numbers and named entities. Auto = model based, Off = never wait extra */
  spellingPatience?: SpellingPatience;
  /** When enabled, starts generating LLM responses during silence before full turn confidence is reached, reducing perceived latency. May increase LLM costs. */
  speculativeTurn?: boolean;
  /** When enabled, if VAD detects no speech, attempts to re-transcribe accumulated audio at turn timeout. Disables silence discount billing while enabled for the active agent or workflow node. */
  retranscribeOnTurnTimeout?: boolean;
  /** Version of the turn detection model to use. */
  turnModel?: TurnModel;
  /** Words or phrases a listener can say while the agent keeps speaking. A short utterance matches when it consists entirely of listed terms, including repetitions or combinations. Matching is case-insensitive. For example, listing "okay" and "got it" matches "Okay, got it." */
  interruptionIgnoreTerms?: string[];
  /** Language codes for which preset ignore-term categories have been activated. Stored explicitly so display is not inferred from term overlap. */
  interruptionIgnoreTermLanguages?: string[];
  /** When enabled, the curated default terms for interruption_ignore_term_languages are used in addition to interruption_ignore_terms. */
  mergeWithDefaultIgnoreTerms?: boolean;
  /** When interruptions are disabled, still transcribe what the user says so it can carry into the next turn. When off, user speech during a non-interruptible turn is ignored and won't trigger a turn. */
  transcribeOnDisabledInterruptions?: boolean;
  /** Configuration for soft timeout functionality. Provides immediate feedback during longer LLM responses. */
  softTimeoutConfig?: SoftTimeoutConfigWorkflowOverride;
  /** What the agent says when it detects a noisy environment. */
  noisyEnvironmentMessage?: string;
}
/**
 * zurg schema for the TurnConfigWorkflowOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const turnConfigWorkflowOverride: core.serialization.Schema<
  any,
  TurnConfigWorkflowOverride
> = core.serialization.object({
  turnTimeout: core.serialization.property('turn_timeout', core.serialization.number().optional()),
  initialWaitTime: core.serialization.property(
    'initial_wait_time',
    core.serialization.number().optional(),
  ),
  silenceEndCallTimeout: core.serialization.property(
    'silence_end_call_timeout',
    core.serialization.number().optional(),
  ),
  turnEagerness: core.serialization.property(
    'turn_eagerness',
    core.serialization.lazy(() => turnEagerness).optional(),
  ),
  spellingPatience: core.serialization.property(
    'spelling_patience',
    core.serialization.lazy(() => spellingPatience).optional(),
  ),
  speculativeTurn: core.serialization.property(
    'speculative_turn',
    core.serialization.boolean().optional(),
  ),
  retranscribeOnTurnTimeout: core.serialization.property(
    'retranscribe_on_turn_timeout',
    core.serialization.boolean().optional(),
  ),
  turnModel: core.serialization.property(
    'turn_model',
    core.serialization.lazy(() => turnModel).optional(),
  ),
  interruptionIgnoreTerms: core.serialization.property(
    'interruption_ignore_terms',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  interruptionIgnoreTermLanguages: core.serialization.property(
    'interruption_ignore_term_languages',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  mergeWithDefaultIgnoreTerms: core.serialization.property(
    'merge_with_default_ignore_terms',
    core.serialization.boolean().optional(),
  ),
  transcribeOnDisabledInterruptions: core.serialization.property(
    'transcribe_on_disabled_interruptions',
    core.serialization.boolean().optional(),
  ),
  softTimeoutConfig: core.serialization.property(
    'soft_timeout_config',
    core.serialization.lazy(() => softTimeoutConfigWorkflowOverride).optional(),
  ),
  noisyEnvironmentMessage: core.serialization.property(
    'noisy_environment_message',
    core.serialization.string().optional(),
  ),
});
export const turnConfigWorkflowOverrideResponse = turnConfigWorkflowOverride;
export const turnConfigWorkflowOverrideRequest = turnConfigWorkflowOverride;
