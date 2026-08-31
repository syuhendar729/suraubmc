export interface HomeHeroRow {
  hero_left_title: string;
  hero_left_description: string;
  hero_left_button_text: string;
  hero_left_button_link: string;
  hero_left_image: string;
  hero_right_title: string;
  hero_right_description: string;
  hero_right_button_text: string;
  hero_right_button_link: string;
}

export interface ProgramItem {
  id: number;
  title: string;
  desc: string;
  iconName: string;
}

export interface HomeProgramsRow {
  title: string;
  description: string;
  items: ProgramItem[];
}

export interface OurProgramFilter {
  id: string;
  title: string;
  desc: string;
}

export interface OurProgramItem {
  id: number;
  title: string;
  category: string;
  desc: string;
  image: string;
  link: string;
}

export interface HomeOurProgramsRow {
  title: string;
  description: string;
  filters: OurProgramFilter[];
  items: OurProgramItem[];
}

export interface CampaignItem {
  id: number;
  title: string;
  tags: string[];
  description: string;
  collected: string;
  target: string;
  progress: number;
  image: string;
  link: string;
}

export interface HomeCampaignsRow {
  title: string;
  description: string;
  view_all_text: string;
  view_all_link: string;
  items: CampaignItem[];
}
