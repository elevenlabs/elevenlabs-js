import { describe, it, expect } from '@jest/globals';
import {
  transferToNumberResultSipSuccessModel,
  transferToNumberResultSipSuccessModelRequest,
  transferToNumberResultSipSuccessModelResponse,
} from '../../../../src/api/types/TransferToNumberResultSipSuccessModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferToNumberResultSipSuccessModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      note: 'test-value',
      conferenceTransferSipCallId: 'test-value',
    } as never;
    const wire = transferToNumberResultSipSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultSipSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      transferNumber: 'test-value',
      reason: 'test-value',
      note: 'test-value',
      conferenceTransferSipCallId: 'test-value',
    } as never;
    const wire = transferToNumberResultSipSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultSipSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reason', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      note: 'test-value',
      conferenceTransferSipCallId: 'test-value',
    } as never;
    const wire = transferToNumberResultSipSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultSipSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit note', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      conferenceTransferSipCallId: 'test-value',
    } as never;
    const wire = transferToNumberResultSipSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultSipSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conferenceTransferSipCallId', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      note: 'test-value',
    } as never;
    const wire = transferToNumberResultSipSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = transferToNumberResultSipSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string transferNumber', () => {
    const value = {
      status: 'success',
      transferNumber: 42,
      reason: 'test-value',
      note: 'test-value',
      conferenceTransferSipCallId: 'test-value',
    } as unknown;
    expect(() => transferToNumberResultSipSuccessModelRequest.jsonOrThrow(value)).toThrow();
  });
});
