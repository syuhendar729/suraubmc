export interface VisionCard {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface VisionMissionRow {
  header_label: string;
  header_title: string;
  cards: VisionCard[];
  missions: string[];
}

export interface SixValue {
  id: number;
  title: string;
  description: string;
}

export interface SixValuesRow {
  header_eyebrow: string;
  header_title: string;
  header_description: string;
  values: SixValue[];
}

export interface Pillar {
  id: string;
  title: string;
  iconName: string;
  description: string;
}

export interface FivePillarsRow {
  header_label: string;
  header_title: string;
  header_description: string;
  pillars: Pillar[];
}

export interface LocationItem {
  id: number;
  title: string;
  address: string;
  note: string;
  iconName: string;
}

export interface LocationsRow {
  header_label: string;
  header_title: string;
  header_description: string;
  locations: LocationItem[];
}

export interface HistoryRow {
  header_label: string;
  header_title: string;
  content: string[];
  image_src: string;
  image_alt: string;
}
