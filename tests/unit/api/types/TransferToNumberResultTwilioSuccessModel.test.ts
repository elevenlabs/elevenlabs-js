import { describe, it, expect } from '@jest/globals';
import {
  transferToNumberResultTwilioSuccessModel,
  transferToNumberResultTwilioSuccessModelRequest,
  transferToNumberResultTwilioSuccessModelResponse,
} from '../../../../src/api/types/TransferToNumberResultTwilioSuccessModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferToNumberResultTwilioSuccessModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      clientMessage: 'test-value',
      agentMessage: 'test-value',
      conferenceName: 'test-value',
      postDialDigits: 'test-value',
      note: 'test-value',
    } as never;
    const wire = transferToNumberResultTwilioSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultTwilioSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      transferNumber: 'test-value',
      reason: 'test-value',
      clientMessage: 'test-value',
      agentMessage: 'test-value',
      conferenceName: 'test-value',
      postDialDigits: 'test-value',
      note: 'test-value',
    } as never;
    const wire = transferToNumberResultTwilioSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultTwilioSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reason', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      clientMessage: 'test-value',
      agentMessage: 'test-value',
      conferenceName: 'test-value',
      postDialDigits: 'test-value',
      note: 'test-value',
    } as never;
    const wire = transferToNumberResultTwilioSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultTwilioSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit clientMessage', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      agentMessage: 'test-value',
      conferenceName: 'test-value',
      postDialDigits: 'test-value',
      note: 'test-value',
    } as never;
    const wire = transferToNumberResultTwilioSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultTwilioSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit postDialDigits', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      clientMessage: 'test-value',
      agentMessage: 'test-value',
      conferenceName: 'test-value',
      note: 'test-value',
    } as never;
    const wire = transferToNumberResultTwilioSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultTwilioSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit note', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      clientMessage: 'test-value',
      agentMessage: 'test-value',
      conferenceName: 'test-value',
      postDialDigits: 'test-value',
    } as never;
    const wire = transferToNumberResultTwilioSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultTwilioSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string transferNumber', () => {
    const value = {
      status: 'success',
      transferNumber: 42,
      reason: 'test-value',
      clientMessage: 'test-value',
      agentMessage: 'test-value',
      conferenceName: 'test-value',
      postDialDigits: 'test-value',
      note: 'test-value',
    } as unknown;
    expect(() => transferToNumberResultTwilioSuccessModelRequest.jsonOrThrow(value)).toThrow();
  });
});
