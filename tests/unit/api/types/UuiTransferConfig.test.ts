import { describe, it, expect } from '@jest/globals';
import {
  uuiTransferConfig,
  uuiTransferConfigRequest,
  uuiTransferConfigResponse,
} from '../../../../src/api/types/UuiTransferConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UuiTransferConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: 'test-value',
      protocolDiscriminator: 'test-value',
      protocolDiscriminatorMode: 'prefix',
    } as never;
    const wire = uuiTransferConfigRequest.jsonOrThrow(value);
    const roundTripped = uuiTransferConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit protocolDiscriminator', () => {
    const value = { data: 'test-value', protocolDiscriminatorMode: 'prefix' } as never;
    const wire = uuiTransferConfigRequest.jsonOrThrow(value);
    const roundTripped = uuiTransferConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit protocolDiscriminatorMode', () => {
    const value = { data: 'test-value', protocolDiscriminator: 'test-value' } as never;
    const wire = uuiTransferConfigRequest.jsonOrThrow(value);
    const roundTripped = uuiTransferConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string data', () => {
    const value = {
      data: 42,
      protocolDiscriminator: 'test-value',
      protocolDiscriminatorMode: 'prefix',
    } as unknown;
    expect(() => uuiTransferConfigRequest.jsonOrThrow(value)).toThrow();
  });
});
