import { describe, it, expect } from '@jest/globals';
import {
  receptionUpdateCustomerFacingAgentRequest,
  receptionUpdateCustomerFacingAgentRequestRequest,
  receptionUpdateCustomerFacingAgentRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/receptionists/types/ReceptionUpdateCustomerFacingAgentRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionUpdateCustomerFacingAgentRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      config: {
        additionalInstructions: 'test-value',
        toneTraits: ['test-value'],
        detailsToCollect: ['test-value'],
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        disableRag: true,
        backgroundVoiceDetection: true,
        turnEagerness: 'patient',
        voiceId: 'test-value',
        language: 'test-value',
        additionalLanguages: ['test-value'],
        firstMessage: 'test-value',
        firstMessageMode: 'interruptible',
        enableEndCallTool: true,
        enableSkipTurnTool: true,
        enablePlayKeypadTouchToneTool: true,
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      name: 'test-value',
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
    } as never;
    const wire = receptionUpdateCustomerFacingAgentRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateCustomerFacingAgentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit config', () => {
    const value = {
      name: 'test-value',
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
    } as never;
    const wire = receptionUpdateCustomerFacingAgentRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateCustomerFacingAgentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      config: {
        additionalInstructions: 'test-value',
        toneTraits: ['test-value'],
        detailsToCollect: ['test-value'],
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        disableRag: true,
        backgroundVoiceDetection: true,
        turnEagerness: 'patient',
        voiceId: 'test-value',
        language: 'test-value',
        additionalLanguages: ['test-value'],
        firstMessage: 'test-value',
        firstMessageMode: 'interruptible',
        enableEndCallTool: true,
        enableSkipTurnTool: true,
        enablePlayKeypadTouchToneTool: true,
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
    } as never;
    const wire = receptionUpdateCustomerFacingAgentRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateCustomerFacingAgentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit widget', () => {
    const value = {
      config: {
        additionalInstructions: 'test-value',
        toneTraits: ['test-value'],
        detailsToCollect: ['test-value'],
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        disableRag: true,
        backgroundVoiceDetection: true,
        turnEagerness: 'patient',
        voiceId: 'test-value',
        language: 'test-value',
        additionalLanguages: ['test-value'],
        firstMessage: 'test-value',
        firstMessageMode: 'interruptible',
        enableEndCallTool: true,
        enableSkipTurnTool: true,
        enablePlayKeypadTouchToneTool: true,
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      name: 'test-value',
    } as never;
    const wire = receptionUpdateCustomerFacingAgentRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateCustomerFacingAgentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
