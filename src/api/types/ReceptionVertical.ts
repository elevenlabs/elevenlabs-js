import * as core from '../../core';

export const ReceptionVertical = {
  SalonBarbershop: 'salon_barbershop',
  NailBeauty: 'nail_beauty',
  Spa: 'spa',
  Medical: 'medical',
  Veterinary: 'veterinary',
  Fitness: 'fitness',
  HomeServices: 'home_services',
  Photography: 'photography',
  Consulting: 'consulting',
  Restaurant: 'restaurant',
  Dental: 'dental',
  AutoService: 'auto_service',
  Tutoring: 'tutoring',
  Legal: 'legal',
  RealEstate: 'real_estate',
  Other: 'other',
} as const;

export type ReceptionVertical = (typeof ReceptionVertical)[keyof typeof ReceptionVertical];

export const receptionVertical: core.serialization.Schema<any, ReceptionVertical> =
  core.serialization.enum_([
    'salon_barbershop',
    'nail_beauty',
    'spa',
    'medical',
    'veterinary',
    'fitness',
    'home_services',
    'photography',
    'consulting',
    'restaurant',
    'dental',
    'auto_service',
    'tutoring',
    'legal',
    'real_estate',
    'other',
  ]);
