import { describe, it, expect } from '@jest/globals';
import {
  conversationChargingCommonModel,
  conversationChargingCommonModelRequest,
  conversationChargingCommonModelResponse,
} from '../../../../src/api/types/ConversationChargingCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationChargingCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit devDiscount', () => {
    const value = {
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isBurst', () => {
    const value = {
      devDiscount: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tier', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llmUsage', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llmPrice', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llmCharge', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callCharge', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platformCharge', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platformUsage', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platformPrice', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit freeMinutesConsumed', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit freeLlmDollarsConsumed', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ttsUsage', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit asrUsage', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit analysis', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      voiceSurchargeCharge: 1,
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSurchargeCharge', () => {
    const value = {
      devDiscount: true,
      isBurst: true,
      tier: 'test-value',
      llmUsage: { irreversibleGeneration: {}, initiatedGeneration: {} },
      llmPrice: 1,
      llmCharge: 1,
      callCharge: 1,
      platformCharge: 1,
      platformUsage: { categoryUsage: { key: { credits: 1, price: 1, quantity: 1 } } },
      platformPrice: 1,
      freeMinutesConsumed: 1,
      freeLlmDollarsConsumed: 1,
      ttsUsage: {
        primaryTtsModel: 'test-value',
        totalAudioOutputSeconds: 1,
        totalCharacters: 1,
        perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
      },
      asrUsage: { asrModel: 'test-value', totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 },
      analysis: {
        total: {
          price: 1,
          charge: 1,
          runs: 1,
          pricePerFeature: { key: 1 },
          chargePerFeature: { key: 1 },
        },
        lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
      },
    } as never;
    const wire = conversationChargingCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationChargingCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
