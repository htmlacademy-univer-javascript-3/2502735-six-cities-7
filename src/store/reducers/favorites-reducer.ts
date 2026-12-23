import { createReducer } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../../const';
import { Offers } from '../../types/offer';
import { requireAuthorization } from '../action';
import { fetchFavoritesAction, changeFavoriteStatusAction } from '../api-actions';

type FavoritesState = {
  favorites: Offers;
  isFavoritesLoading: boolean;
  hasFavoritesError: boolean;
};

const initialState: FavoritesState = {
  favorites: [],
  isFavoritesLoading: false,
  hasFavoritesError: false,
};

const favoritesReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(fetchFavoritesAction.pending, (state) => {
      state.isFavoritesLoading = true;
      state.hasFavoritesError = false;
    })
    .addCase(fetchFavoritesAction.fulfilled, (state, action) => {
      state.favorites = action.payload;
      state.isFavoritesLoading = false;
    })
    .addCase(fetchFavoritesAction.rejected, (state) => {
      state.isFavoritesLoading = false;
      state.hasFavoritesError = true;
    })
    .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
      const { offerId, isFavorite, offer } = action.payload;
      state.favorites = state.favorites.filter((item) => item.id !== offerId);

      if (isFavorite) {
        state.favorites.push(offer);
      }
    })
    .addCase(requireAuthorization, (state, action) => {
      if (action.payload !== AuthorizationStatus.Auth) {
        state.favorites = [];
      }
    });
});

export default favoritesReducer;
