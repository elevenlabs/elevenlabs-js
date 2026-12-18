import { describe, it, expect } from '@jest/globals';
import {
  workflowPhoneNumberNodeModelInput,
  workflowPhoneNumberNodeModelInputRequest,
  workflowPhoneNumberNodeModelInputResponse,
} from '../../../../src/api/types/WorkflowPhoneNumberNodeModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowPhoneNumberNodeModelInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customSipHeaders', () => {
    const value = {
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferType', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sipReferPlayDialtone', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit uui', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit postDialDigits', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit label', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit position', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit edgeOrder', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit providerConfigs', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: {
        data: 'test-value',
        protocolDiscriminator: 'test-value',
        protocolDiscriminatorMode: 'prefix',
      },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
    } as never;
    const wire = workflowPhoneNumberNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowPhoneNumberNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
