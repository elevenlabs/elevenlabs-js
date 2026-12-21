import { describe, it, expect } from '@jest/globals';
import {
  receptionCustomerFacingConfigOutput,
  receptionCustomerFacingConfigOutputRequest,
  receptionCustomerFacingConfigOutputResponse,
} from '../../../../src/api/types/ReceptionCustomerFacingConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionCustomerFacingConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalInstructions', () => {
    const value = {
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toneTraits', () => {
    const value = {
      additionalInstructions: 'test-value',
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit detailsToCollect', () => {
    const value = {
      additionalInstructions: 'test-value',
      toneTraits: ['test-value'],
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llm', () => {
    const value = {
      additionalInstructions: 'test-value',
      toneTraits: ['test-value'],
      detailsToCollect: ['test-value'],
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reasoningEffort', () => {
    const value = {
      additionalInstructions: 'test-value',
      toneTraits: ['test-value'],
      detailsToCollect: ['test-value'],
      llm: 'gpt-4o-mini',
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableRag', () => {
    const value = {
      additionalInstructions: 'test-value',
      toneTraits: ['test-value'],
      detailsToCollect: ['test-value'],
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit backgroundVoiceDetection', () => {
    const value = {
      additionalInstructions: 'test-value',
      toneTraits: ['test-value'],
      detailsToCollect: ['test-value'],
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      disableRag: true,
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnEagerness', () => {
    const value = {
      additionalInstructions: 'test-value',
      toneTraits: ['test-value'],
      detailsToCollect: ['test-value'],
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      disableRag: true,
      backgroundVoiceDetection: true,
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceId', () => {
    const value = {
      additionalInstructions: 'test-value',
      toneTraits: ['test-value'],
      detailsToCollect: ['test-value'],
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      disableRag: true,
      backgroundVoiceDetection: true,
      turnEagerness: 'patient',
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      additionalInstructions: 'test-value',
      toneTraits: ['test-value'],
      detailsToCollect: ['test-value'],
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      disableRag: true,
      backgroundVoiceDetection: true,
      turnEagerness: 'patient',
      voiceId: 'test-value',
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalLanguages', () => {
    const value = {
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
      firstMessage: 'test-value',
      firstMessageMode: 'interruptible',
      enableEndCallTool: true,
      enableSkipTurnTool: true,
      enablePlayKeypadTouchToneTool: true,
      agentRules: [
        {
          title: 'test-value',
          description: 'test-value',
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit firstMessage', () => {
    const value = {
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
      firstMessageMode: 'interruptible',
      enableEndCallTool: true,
      enableSkipTurnTool: true,
      enablePlayKeypadTouchToneTool: true,
      agentRules: [
        {
          title: 'test-value',
          description: 'test-value',
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit firstMessageMode', () => {
    const value = {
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
      enableEndCallTool: true,
      enableSkipTurnTool: true,
      enablePlayKeypadTouchToneTool: true,
      agentRules: [
        {
          title: 'test-value',
          description: 'test-value',
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableEndCallTool', () => {
    const value = {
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
      enableSkipTurnTool: true,
      enablePlayKeypadTouchToneTool: true,
      agentRules: [
        {
          title: 'test-value',
          description: 'test-value',
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableSkipTurnTool', () => {
    const value = {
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
      enablePlayKeypadTouchToneTool: true,
      agentRules: [
        {
          title: 'test-value',
          description: 'test-value',
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enablePlayKeypadTouchToneTool', () => {
    const value = {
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
      agentRules: [
        {
          title: 'test-value',
          description: 'test-value',
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentRules', () => {
    const value = {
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferRules', () => {
    const value = {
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hideCallerNumberOnTransfers', () => {
    const value = {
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit recordAfterTransfers', () => {
    const value = {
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit procedures', () => {
    const value = {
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
          priority: 'strict',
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
      enableSecureMode: true,
      enableSpamProtection: true,
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableSecureMode', () => {
    const value = {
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
          priority: 'strict',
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
      enableSpamProtection: true,
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableSpamProtection', () => {
    const value = {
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
          priority: 'strict',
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
    } as never;
    const wire = receptionCustomerFacingConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = receptionCustomerFacingConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
