import { User } from './review';

export type Location = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type City = {
  name: string;
  location: Location;
};

export type Offer = {
  id: string;
  title: string;
  type: string;
  price: number;
  city: City;
  location: Location;
  isFavorite: boolean;
  isPremium: boolean;
  rating: number;
  previewImage: string;
};

export type FullOffer = Offer & {
  description: string;
  bedrooms: number;
  goods: string[];
  host: User;
  images: string[];
  maxAdults: number;
};

export type Offers = Offer[];

export type Point = Pick<Offer, 'id' | 'location'>;

export type FavoriteStatus = {
  offerId: string;
  isFavorite: boolean;
};

export type FavoriteResult = FavoriteStatus & {
  offer: Offer;
};
