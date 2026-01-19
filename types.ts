
export enum AppView {
  HOME = 'home',
  PET_DETAIL = 'pet-detail',
  WIZARD = 'wizard',
  MESSAGES = 'messages',
  FAVORITES = 'favorites',
  PROFILE = 'profile'
}

export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: 'Male' | 'Female';
  distance: string;
  image: string;
  tags: string[];
  description: string;
  status: 'Available' | 'Adopted' | 'Active';
}

export interface ApplicationData {
  fullName: string;
  phone: string;
  livingSituation: 'Apartment' | 'House';
  ownership: 'Own' | 'Rent';
  hoursAlone: number;
  hasOtherPets: boolean;
  hasChildren: boolean;
  experience: string;
  terms: {
    checkins: boolean;
    medical: boolean;
    fees: boolean;
  };
}
