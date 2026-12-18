import { type BaseSchema, type MaybeValid, SchemaType } from '../../Schema';
import { getErrorMessageForIncorrectType } from '../../utils/getErrorMessageForIncorrectType';
import { isPlainObject } from '../../utils/isPlainObject';
import { keys } from '../../utils/keys';
import { maybeSkipValidation } from '../../utils/maybeSkipValidation';
import { enum_ } from '../enum/index';
import type { ObjectSchema } from '../object/index';
import { getObjectLikeUtils, type ObjectLikeSchema } from '../object-like/index';
import { getSchemaUtils } from '../schema-utils/index';
import type { Discriminant } from './discriminant';
import type {
  inferParsedDiscriminant,
  inferParsedUnion,
  inferRawDiscriminant,
  inferRawUnion,
  UnionSubtypes,
} from './types';

// eslint-disable-next-line @typescript-eslint/unbound-method
const _hasOwn = Object.prototype.hasOwnProperty;

export function union<D extends string | Discriminant<any, any>, U extends UnionSubtypes<any>>(
  discriminant: D,
  union: U,
): ObjectLikeSchema<inferRawUnion<D, U>, inferParsedUnion<D, U>> {
  const rawDiscriminant =
    typeof discriminant === 'string'
      ? discriminant
      : (discriminant.rawDiscriminant as inferRawDiscriminant<D>);
  const parsedDiscriminant =
    typeof discriminant === 'string'
      ? discriminant
      : (discriminant.parsedDiscriminant as inferParsedDiscriminant<D>);

  const discriminantValueSchema = enum_(keys(union) as string[]);

  const baseSchema: BaseSchema<inferRawUnion<D, U>, inferParsedUnion<D, U>> = {
    parse: (raw, opts) => {
      return transformAndValidateUnion({
        value: raw,
        discriminant: rawDiscriminant,
        transformedDiscriminant: parsedDiscriminant,
        transformDiscriminantValue: (discriminantValue) =>
          discriminantValueSchema.parse(discriminantValue, {
            allowUnrecognizedEnumValues: opts?.allowUnrecognizedUnionMembers,
            breadcrumbsPrefix: [...(opts?.breadcrumbsPrefix ?? []), rawDiscriminant],
          }),
        getAdditionalPropertiesSchema: (discriminantValue) => union[discriminantValue],
        allowUnrecognizedUnionMembers: opts?.allowUnrecognizedUnionMembers,
        transformAdditionalProperties: (additionalProperties, additionalPropertiesSchema) =>
          additionalPropertiesSchema.parse(additionalProperties, opts),
        breadcrumbsPrefix: opts?.breadcrumbsPrefix,
      });
    },
    json: (parsed, opts) => {
      return transformAndValidateUnion({
        value: parsed,
        discriminant: parsedDiscriminant,
        transformedDiscriminant: rawDiscriminant,
        transformDiscriminantValue: (discriminantValue) =>
          discriminantValueSchema.json(discriminantValue, {
            allowUnrecognizedEnumValues: opts?.allowUnrecognizedUnionMembers,
            breadcrumbsPrefix: [...(opts?.breadcrumbsPrefix ?? []), parsedDiscriminant],
          }),
        getAdditionalPropertiesSchema: (discriminantValue) => union[discriminantValue],
        allowUnrecognizedUnionMembers: opts?.allowUnrecognizedUnionMembers,
        transformAdditionalProperties: (additionalProperties, additionalPropertiesSchema) =>
          additionalPropertiesSchema.json(additionalProperties, opts),
        breadcrumbsPrefix: opts?.breadcrumbsPrefix,
      });
    },
    getType: () => SchemaType.UNION,
  };

  return {
    ...maybeSkipValidation(baseSchema),
    ...getSchemaUtils(baseSchema),
    ...getObjectLikeUtils(baseSchema),
  };
}

function transformAndValidateUnion<
  TransformedDiscriminant extends string,
  TransformedDiscriminantValue extends string,
  TransformedAdditionalProperties,
>({
  value,
  discriminant,
  transformedDiscriminant,
  transformDiscriminantValue,
  getAdditionalPropertiesSchema,
  allowUnrecognizedUnionMembers = false,
  transformAdditionalProperties,
  breadcrumbsPrefix = [],
}: {
  value: unknown;
  discriminant: string;
  transformedDiscriminant: TransformedDiscriminant;
  transformDiscriminantValue: (
    discriminantValue: unknown,
  ) => MaybeValid<TransformedDiscriminantValue>;
  getAdditionalPropertiesSchema: (discriminantValue: string) => ObjectSchema<any, any> | undefined;
  allowUnrecognizedUnionMembers: boolean | undefined;
  transformAdditionalProperties: (
    additionalProperties: unknown,
    additionalPropertiesSchema: ObjectSchema<any, any>,
  ) => MaybeValid<TransformedAdditionalProperties>;
  breadcrumbsPrefix: string[] | undefined;
}): MaybeValid<
  Record<TransformedDiscriminant, TransformedDiscriminantValue> & TransformedAdditionalProperties
> {
  if (!isPlainObject(value)) {
    return {
      ok: false,
      errors: [
        {
          path: breadcrumbsPrefix,
          message: getErrorMessageForIncorrectType(value, 'object'),
        },
      ],
    };
  }

  const discriminantValue = value[discriminant];

  if (discriminantValue == null) {
    return {
      ok: false,
      errors: [
        {
          path: breadcrumbsPrefix,
          message: `Missing discriminant ("${discriminant}")`,
        },
      ],
    };
  }

  const transformedDiscriminantValue = transformDiscriminantValue(discriminantValue);
  if (!transformedDiscriminantValue.ok) {
    return {
      ok: false,
      errors: transformedDiscriminantValue.errors,
    };
  }

  const additionalPropertiesSchema = getAdditionalPropertiesSchema(
    transformedDiscriminantValue.value,
  );

  // The discriminant key is included in what the variant schema sees ONLY when that schema's
  // own property list (either direction — this function runs for both parse and json, and
  // `discriminant` is always the INPUT side's key name either way) actually declares it. Most
  // variants don't: they're plain objects with no interest in the tag at all, and seeing an
  // extra key they never declared throws a real "Unexpected key" under the default strict
  // `unrecognizedObjectKeys: 'fail'`. But a variant built via `.extend(someSharedBase)` can
  // inherit a requirement for that same key from the shared base (e.g. every CatalogObject
  // variant extends CatalogObjectBase, which declares `type` as required) — unconditionally
  // withholding it there made that variant's OWN validation fail with a spurious "Missing
  // required key" even though the real input had it. The final merge below re-sets
  // `[transformedDiscriminant]` after spreading the variant's own transformed value regardless,
  // so including it here when wanted is safe even when the variant's own output also
  // independently includes the same key.
  const variantWantsDiscriminant =
    additionalPropertiesSchema != null &&
    (additionalPropertiesSchema._getRawProperties().includes(discriminant as never) ||
      additionalPropertiesSchema._getParsedProperties().includes(discriminant as never));
  const additionalProperties: Record<string, unknown> = {};
  for (const key in value) {
    if (_hasOwn.call(value, key) && (key !== discriminant || variantWantsDiscriminant)) {
      additionalProperties[key] = value[key];
    }
  }

  if (additionalPropertiesSchema == null) {
    if (allowUnrecognizedUnionMembers) {
      return {
        ok: true,
        value: {
          [transformedDiscriminant]: transformedDiscriminantValue.value,
          ...additionalProperties,
        } as Record<TransformedDiscriminant, TransformedDiscriminantValue> &
          TransformedAdditionalProperties,
      };
    } else {
      return {
        ok: false,
        errors: [
          {
            path: [...breadcrumbsPrefix, discriminant],
            message: 'Unexpected discriminant value',
          },
        ],
      };
    }
  }

  const transformedAdditionalProperties = transformAdditionalProperties(
    additionalProperties,
    additionalPropertiesSchema,
  );
  if (!transformedAdditionalProperties.ok) {
    return transformedAdditionalProperties;
  }

  return {
    ok: true,
    value: {
      [transformedDiscriminant]: discriminantValue,
      ...transformedAdditionalProperties.value,
    } as Record<TransformedDiscriminant, TransformedDiscriminantValue> &
      TransformedAdditionalProperties,
  };
}
