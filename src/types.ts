export type ScreenID = 
  | 'splash'
  | 'login'
  | 'registration'
  | 'home'
  | 'passport'
  | 'profile-entry'
  | 'health-report'
  | 'reminders'
  | 'toxic-food'
  | 'medical-risk'
  | 'upload-avatar'
  | 'profile-detail'
  | 'medical-records'
  | 'daily-record';

export interface PetProfile {
  name: string;
  age: string;
  breed: string;
  gender: 'boy' | 'girl';
  neutered: boolean;
  weight: string;
  size: 'small' | 'medium' | 'large';
  avatar?: string;
  healthScore: number;
}
