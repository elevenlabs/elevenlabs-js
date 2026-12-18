import { describe, it, expect } from '@jest/globals';
import {
  receptionCustomerFacingAgentResponse,
  receptionCustomerFacingAgentResponseRequest,
  receptionCustomerFacingAgentResponseResponse,
} from '../../../../src/api/types/ReceptionCustomerFacingAgentResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionCustomerFacingAgentResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentId', () => {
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit config', () => {
    const value = {
      agentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deactivatedAtUnix', () => {
    const value = {
      agentId: 'test-value',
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deactivationReason', () => {
    const value = {
      agentId: 'test-value',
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      agentId: 'test-value',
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      agentExists: true,
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentExists', () => {
    const value = {
      agentId: 'test-value',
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isTransferAllowed', () => {
    const value = {
      agentId: 'test-value',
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit widget', () => {
    const value = {
      agentId: 'test-value',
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
      isActive: true,
    } as never;
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isActive', () => {
    const value = {
      agentId: 'test-value',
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
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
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
    const wire = receptionCustomerFacingAgentResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingAgentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
