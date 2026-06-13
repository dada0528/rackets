import React from 'react';

export interface Option {
  label: string;
  value: string;
  icon?: React.ReactNode;
  description?: string;
  isCustom?: boolean;
}

export interface Question {
  id: string;
  text: string;
  subText?: string;
  options: Option[];
}

export interface UserPreferences {
  [key: string]: string;
}

export interface RacketFeature {
  name: string;
  description: string;
}

export interface RadarStats {
  offense: number; // 進攻
  defense: number; // 防守
  speed: number;   // 速度
  control: number; // 控球
  accessibility: number; // 上手度
}

export interface RacketRecommendation {
  name: string;
  brand: string;
  series: string;
  priceRange: string;
  weight: string;
  balance: string;
  stiffness: string;
  features: RacketFeature[];
  radarStats: RadarStats;
  reason: string;
  famousPlayers?: string[]; // Added: List of pro players
  imageUrl?: string;
}

export interface StringRecommendation {
  name: string;
  brand: string;
  tension: string; // e.g. "24-26 lbs"
  characteristic: string; // e.g. "High Repulsion", "Durability"
  reason: string;
}

export interface RecommendationResult {
  rackets: RacketRecommendation[];
  strings: StringRecommendation[];
}

export interface ComparisonAnalysis {
  winner: string; // Name of the racket that "wins" generally or for specific style
  summary: string; // Short summary of the battle
  powerComparison: string; // Text comparing power
  speedComparison: string; // Text comparing speed
  controlComparison: string; // Text comparing control
  recommendation: string; // Final verdict
}

export interface StringCompareItem {
  brand: string;
  name: string;
}

export interface StringComparisonResult {
  brand: string;
  name: string;
  diameter: string;       // e.g. "0.65mm"
  feeling: string;        // e.g. "硬朗", "適中", "偏軟"
  durability: number;     // 1-10
  repulsion: number;      // 1-10
  control: number;        // 1-10
  hittingSound: number;   // 1-10
  advantages: string[];
  disadvantages: string[];
  suitableFor: string;    // Suitable playstyle / rackets
}

export interface StringComparisonAnalysis {
  summary: string;
  strings: StringComparisonResult[];
}

export enum AppState {
  INTRO = 'INTRO',
  QUIZ = 'QUIZ',
  STRING_QUIZ = 'STRING_QUIZ', 
  SEARCH_INPUT = 'SEARCH_INPUT',
  SIMILAR_INPUT = 'SIMILAR_INPUT',
  PLAYER_INPUT = 'PLAYER_INPUT',
  STRING_COMPARE_INPUT = 'STRING_COMPARE_INPUT',
  LOADING = 'LOADING',
  RESULTS = 'RESULTS',
  STRING_COMPARE_RESULTS = 'STRING_COMPARE_RESULTS',
  GEAR_BAG = 'GEAR_BAG',
  COMPARE = 'COMPARE', // New State
  ERROR = 'ERROR'
}