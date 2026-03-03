/**
 * Reconstructed Types for Maharaja Marble & Granites
 *
 * These types were reconstructed from the existing codebase as the original types.ts file was missing.
 */

export type IndoorOutdoor = 'indoor' | 'outdoor';

export type ColorPreference = 'light' | 'dark' | 'medium' | 'any' | 'no_preference';

export type TextureType = 'plain' | 'veined' | 'textured' | 'any';

export type KitchenLayout = 'straight' | 'l_shaped' | 'u_shaped' | 'island' | 'parallel' | 'l_shape' | 'u_shape' | 'other';

export type BacksplashChoice = 'same_material' | 'tiles' | 'glass' | 'other' | 'different_material';

export type Timeline = 'within_1_week' | 'within_2_4_weeks' | 'within_1_2_months' | 'within_3_months' | 'exploring' | 'just_exploring';

export type ProjectType = 'new_construction' | 'renovation' | 'commercial' | 'just_exploring';

export type ShutterStatus = 'not_started' | 'finalized' | 'in_production' | 'installed' | 'not_finalized';

export type DesignTone = 'same_tone' | 'contrast' | 'any' | 'open_to_suggestions';

export type WhatMattersMost = 'price' | 'quality' | 'design' | 'brand' | 'durability' | 'maintenance';

export type MaterialBrand = 'AGL' | 'Paradigm' | 'Qroz' | 'Kalinga' | 'GLOBAL' | 'Imported' | 'Other';

export type ContactPreference = 'whatsapp' | 'call' | 'email' | 'showroom_visit';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'disqualified' | 'closed';

export type LeadClassification = 'HOT' | 'WARM' | 'COOL' | 'COLD';

export type BuyerType = 'brand_conscious' | 'price_conscious' | 'quality_conscious' | 'design_conscious' | 'exploring';

export type Urgency = 'immediate' | 'short_term' | 'medium_term' | 'exploring';

export interface QuestionnaireData {
  id?: string;
  name?: string;
  email?: string;
  contactNumber?: string;
  location?: IndoorOutdoor;
  colorPreference?: ColorPreference;
  texturePreference?: TextureType;
  kitchenLayout?: KitchenLayout;
  backsplashChoice?: BacksplashChoice;
  timeline?: Timeline;
  projectType?: ProjectType;
  shutterStatus?: ShutterStatus;
  designTone?: DesignTone;
  whatMattersMost?: WhatMattersMost[];
  concerns?: string[];
  brandPreferences?: MaterialBrand[];
  hasContractor?: boolean;
  contractorContact?: string;
  hasDrawing?: boolean;
  contactPreference?: ContactPreference;
  additionalNotes?: string;
  createdAt?: Date;
}

export interface Material {
  id: string;
  name: string;
  type: 'quartz' | 'granite' | 'quartzite' | 'onyx' | 'nano_slab' | 'composite_marble';
  brand: MaterialBrand | string;
  colorTone: 'light' | 'medium' | 'dark';
  primaryColors: string[];
  texture: 'plain' | 'veined' | 'textured' | 'speckled' | 'natural';
  pattern: string;
  thickness: number[];
  priceRange: {
    min: number;
    max: number;
    currency: 'INR';
    unit: 'per_sqft';
  };
  porosity: 'low' | 'medium' | 'high';
  hardness: number;
  heatResistance: number;
  stainResistant: boolean;
  scratchResistant: boolean;
  suitableFor: ('kitchen' | 'bathroom' | 'backsplash' | 'outdoor' | 'flooring' | 'wall_cladding')[];
  indoorOnly: boolean;
  recommendedForLightBacksplash: boolean;
  inStock: boolean;
  stockQuantity: number;
  leadTime: number;
  slabSize: {
    length: number;
    width: number;
  };
  origin?: string;
  description: string;
  recommendedCombos: string[];
  imageUrl?: string;
}

export interface MaterialFilters {
  type?: string[];
  brand?: string[];
  colorTone?: string[];
  texture?: string[];
  priceMin?: number;
  priceMax?: number;
  inStock?: boolean;
  search?: string;
}

export interface MaterialRecommendation {
  material: Material;
  score: number;
  reasons: string[];
}

export interface LeadScore {
  money: number;
  authority: number;
  need: number;
  total: number;
  classification: LeadClassification;
  buyerType: BuyerType;
  urgency: Urgency;
}

export interface Lead {
  id: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  questionnaireData: string; // JSON string
  moneyScore: number;
  authorityScore: number;
  needScore: number;
  totalScore: number;
  classification: LeadClassification;
  buyerType: BuyerType;
  urgency: Urgency;
  status: LeadStatus;
  recommendedMaterials: string; // JSON string of IDs
  notes: string | null;
  source: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}
