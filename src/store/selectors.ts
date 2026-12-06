import { createSelector } from '@reduxjs/toolkit';
import { SortType } from '../components/sort-options/sort-options';
import { AuthorizationStatus } from '../const';
import { FullOffer, Offers } from '../types/offer';
import { Review } from '../types/review';
import sortOffers from '../utils/sort-offers';
import { RootState } from './index';

export const selectCity = (state: RootState): string => state.offers.city;
export const selectOffers = (state: RootState): Offers => state.offers.offers;
export const selectIsOffersLoading = (state: RootState): boolean =>
  state.offers.isOffersLoading;
export const selectHasError = (state: RootState): boolean =>
  state.offers.hasError;

export const selectActiveOffer = (state: RootState): FullOffer | null =>
  state.offers.activeOffer;
export const selectNearbyOffers = (state: RootState): Offers =>
  state.offers.nearbyOffers;
export const selectReviews = (state: RootState): Review[] =>
  state.offers.reviews;
export const selectIsOfferLoading = (state: RootState): boolean =>
  state.offers.isOfferLoading;
export const selectIsOfferNotFound = (state: RootState): boolean =>
  state.offers.isOfferNotFound;

export const selectAuthorizationStatus = (
  state: RootState
): AuthorizationStatus => state.user.authorizationStatus;
export const selectUserEmail = (state: RootState): string | null =>
  state.user.userEmail;

export const selectIsCommentSending = (state: RootState): boolean =>
  state.comment.isCommentSending;

export const selectCityOffers = createSelector(
  [selectOffers, selectCity],
  (offers: Offers, city: string): Offers =>
    offers.filter((offer) => offer.city.name === city)
);

export const makeSelectSortedCityOffers = () =>
  createSelector(
    [selectCityOffers, (_state: RootState, sortType: SortType) => sortType],
    (cityOffers: Offers, sortType: SortType): Offers =>
      sortOffers(cityOffers, sortType)
  );
