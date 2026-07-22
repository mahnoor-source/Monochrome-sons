export type WatchCategory = 'featured' | 'men' | 'women' | 'smart' | 'bestsellers' | 'couple';

export type WatchMechanism = 'Automatic' | 'Quartz' | 'Skeleton' | 'Leather' | 'Steel' | 'Chronograph' | 'Smart';

export interface WatchSpec {
  caseDiameter: string;
  caseThickness: string;
  waterResistance: string;
  movement: string;
  powerReserve?: string;
  glass: string;
  strapWidth: string;
  weight: string;
}

export interface SmartFeatures {
  heartRate: boolean;
  gps: boolean;
  display: string;
  waterproof: string;
  bluetoothCalling: boolean;
  sleepTracking: boolean;
  batteryLife: string;
}

export interface Watch {
  id: string;
  name: string;
  series: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  category: WatchCategory[];
  mechanism: WatchMechanism;
  material: 'Matte Black' | 'Gunmetal Grey' | 'Dark Steel' | 'Metallic Silver' | 'Charcoal Grey';
  isBestSeller?: boolean;
  isNewRelease?: boolean;
  coupleMatchId?: string;
  coupleType?: 'His' | 'Hers' | 'Matching Set';
  coupleSubCategory?: 'Anniversary Collection' | 'Wedding Collection' | 'Gift Collection' | 'Matching Watches';
  '3dModelPreset': 'chronograph' | 'skeleton' | 'minimal' | 'smart' | 'luxury';
  dialColor: string;
  bezelColor: string;
  accentColor: string;
  strapColor: string;
  description: string;
  specs: WatchSpec;
  smartFeatures?: SmartFeatures;
}

export interface CartItem {
  watch: Watch;
  quantity: number;
  selectedStrap?: string;
  engravingText?: string;
}
