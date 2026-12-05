export interface BmcHighlight {
  iconName: string;
  text: string;
}

export interface BmcClass {
  id: string;
  category: "intrapreneur" | "entrepreneur";
  title: string;
  icon_name: string;
  images: string[];
  schedule: string;
  location: string;
  short_description: string;
  description: string[];
  highlights: BmcHighlight[];
  min_infaq: number;
  infaq_options: number[];
  allow_free: boolean;
}

export interface BmcPaymentInfo {
  qris_image: string;
  bsi_account_number: string;
  bsi_account_name: string;
}

export interface BmcRegistration {
  id: number;
  class_id: string;
  name: string;
  phone: string;
  infaq_amount: number;
  reason: string;
  payment_method: "qris" | "bsi" | "free";
  proof_image_path: string;
  sender_account_name: string;
  status: "pending" | "verified";
  created_at: string;
}
