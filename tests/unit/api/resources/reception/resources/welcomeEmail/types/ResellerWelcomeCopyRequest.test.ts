import { describe, it, expect } from '@jest/globals';
import {
  resellerWelcomeCopyRequest_3,
  resellerWelcomeCopyRequestRequest,
  resellerWelcomeCopyRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerWelcomeCopyRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      detailsTable: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      subject: [{ value: 'test-value', type: 'text' }],
      heading: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      ctaLabel: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit detailsTable', () => {
    const value = {
      subject: [{ value: 'test-value', type: 'text' }],
      heading: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      ctaLabel: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subject', () => {
    const value = {
      detailsTable: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      heading: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      ctaLabel: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit heading', () => {
    const value = {
      detailsTable: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      subject: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      ctaLabel: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit greeting', () => {
    const value = {
      detailsTable: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      subject: [{ value: 'test-value', type: 'text' }],
      heading: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      ctaLabel: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit intro', () => {
    const value = {
      detailsTable: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      subject: [{ value: 'test-value', type: 'text' }],
      heading: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      ctaLabel: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit body', () => {
    const value = {
      detailsTable: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      subject: [{ value: 'test-value', type: 'text' }],
      heading: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      ctaLabel: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ctaLabel', () => {
    const value = {
      detailsTable: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      subject: [{ value: 'test-value', type: 'text' }],
      heading: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      closing: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit closing', () => {
    const value = {
      detailsTable: [
        {
          label: [{ value: 'test-value', type: 'text' }],
          value: [{ value: 'test-value', type: 'text' }],
        },
      ],
      subject: [{ value: 'test-value', type: 'text' }],
      heading: [{ value: 'test-value', type: 'text' }],
      greeting: [{ value: 'test-value', type: 'text' }],
      intro: [{ value: 'test-value', type: 'text' }],
      body: [{ value: 'test-value', type: 'text' }],
      ctaLabel: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = resellerWelcomeCopyRequestRequest.jsonOrThrow(value);
    const roundTripped = resellerWelcomeCopyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
