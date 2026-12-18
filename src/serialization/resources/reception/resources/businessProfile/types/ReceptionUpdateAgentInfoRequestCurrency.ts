import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { receptionUpdateAgentInfoRequestCurrency } from '../../../../../../api/resources/reception/resources/businessProfile/types/ReceptionUpdateAgentInfoRequestCurrency';

export const ReceptionUpdateAgentInfoRequestCurrency: core.serialization.Schema<
  ReceptionUpdateAgentInfoRequestCurrency.Raw,
  ElevenLabs.reception.businessProfile.ReceptionUpdateAgentInfoRequestCurrency
> = receptionUpdateAgentInfoRequestCurrency;

export declare namespace ReceptionUpdateAgentInfoRequestCurrency {
  export type Raw =
    | 'USD'
    | 'EUR'
    | 'GBP'
    | 'PLN'
    | 'CAD'
    | 'AUD'
    | 'CHF'
    | 'SEK'
    | 'NOK'
    | 'DKK'
    | 'ISK'
    | 'CZK'
    | 'HUF'
    | 'RON'
    | 'BGN'
    | 'JPY'
    | 'CNY'
    | 'TWD'
    | 'INR'
    | 'BRL'
    | 'MXN'
    | 'KRW'
    | 'SGD'
    | 'HKD'
    | 'NZD'
    | 'ZAR'
    | 'AED'
    | 'SAR'
    | 'QAR'
    | 'KWD'
    | 'ILS'
    | 'TRY'
    | 'THB'
    | 'IDR'
    | 'MYR'
    | 'PHP'
    | 'VND'
    | 'BDT'
    | 'RUB'
    | 'UAH'
    | 'CLP'
    | 'COP'
    | 'ARS'
    | 'PEN'
    | 'EGP'
    | 'NGN'
    | 'KES'
    | 'PKR'
    | 'GEL';
}
