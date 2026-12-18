import { describe, it, expect } from '@jest/globals';
import {
  templateRunInputElement,
  templateRunInputElementRequest,
  templateRunInputElementResponse,
} from '../../../../src/api/types/TemplateRunInputElement';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateRunInputElement', () => {
  it('accepts branch: 0', () => {
    const value = 'test-value' as never;
    expect(() =>
      templateRunInputElementResponse.parseOrThrow(
        templateRunInputElementRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 1', () => {
    const value = true as never;
    expect(() =>
      templateRunInputElementResponse.parseOrThrow(
        templateRunInputElementRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 2', () => {
    const value = 1 as never;
    expect(() =>
      templateRunInputElementResponse.parseOrThrow(
        templateRunInputElementRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 3', () => {
    const value = 1 as never;
    expect(() =>
      templateRunInputElementResponse.parseOrThrow(
        templateRunInputElementRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TemplateInputReference', () => {
    const value = { type: 'generation', generationId: 'test-value' } as never;
    expect(() =>
      templateRunInputElementResponse.parseOrThrow(
        templateRunInputElementRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 5', () => {
    const value = [{}] as never;
    expect(() =>
      templateRunInputElementResponse.parseOrThrow(
        templateRunInputElementRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
