import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosError, AxiosInstance } from 'axios';
import { AuthorizationStatus, APIRoute, FavoriteStatusCode } from '../const';
import { saveToken, dropToken } from '../services/token';
import { AuthData, AuthInfo } from '../types/auth';
import { FullOffer, Offers, FavoriteStatus, FavoriteResult, Offer } from '../types/offer';
import { requireAuthorization, setUserEmail } from './action';
import { AppDispatch, RootState } from './index';
import { NewReviewData, Review } from '../types/review';

type ThunkConfig = {
  dispatch: AppDispatch;
  state: RootState;
  extra: AxiosInstance;
};

export const fetchOffersAction = createAsyncThunk<Offers, undefined, ThunkConfig>(
  'offers/fetchOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offers>(APIRoute.Offers);
    return data;
  }
);

export const fetchOfferDetailsAction = createAsyncThunk<
  {
    offer: FullOffer;
    nearbyOffers: Offers;
    reviews: Review[];
  },
  string,
  ThunkConfig
>('offer/fetchDetails', async (offerId, { extra: api, rejectWithValue }) => {
  try {
    const offerResponse = await api.get<FullOffer>(`${APIRoute.Offers}/${offerId}`);
    const [nearbyResponse, reviewsResponse] = await Promise.all([
      api.get<Offers>(`${APIRoute.Offers}/${offerId}/nearby`),
      api.get<Review[]>(`${APIRoute.Comments}/${offerId}`),
    ]);

    return {
      offer: offerResponse.data,
      nearbyOffers: nearbyResponse.data,
      reviews: reviewsResponse.data,
    };
  } catch (error) {
    const axiosError = error as AxiosError;
    return rejectWithValue(axiosError.response?.status);
  }
});

export const postReviewAction = createAsyncThunk<
  Review,
  NewReviewData,
  ThunkConfig
>('offer/postReview', async ({ offerId, comment, rating }, { extra: api }) => {
  const { data } = await api.post<Review>(`${APIRoute.Comments}/${offerId}`, {
    comment,
    rating,
  });
  return data;
});

export const fetchFavoritesAction = createAsyncThunk<Offers, undefined, ThunkConfig>(
  'favorites/fetchFavorites',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offers>(APIRoute.Favorite);
    return data;
  }
);

export const changeFavoriteStatusAction = createAsyncThunk<FavoriteResult, FavoriteStatus, ThunkConfig>(
  'favorites/changeStatus',
  async ({ offerId, isFavorite }, { extra: api }) => {
    let status = FavoriteStatusCode.Remove;

    if (isFavorite) {
      status = FavoriteStatusCode.Add;
    }

    const { data } = await api.post<Offer>(`${APIRoute.Favorite}/${offerId}/${status}`);

    return { offerId, isFavorite, offer: data };
  }
);

export const checkAuthAction = createAsyncThunk<void, undefined, ThunkConfig>(
  'user/checkAuth',
  async (_arg, { dispatch, extra: api }) => {
    try {
      const { data } = await api.get<AuthInfo>(APIRoute.Login);
      dispatch(requireAuthorization(AuthorizationStatus.Auth));
      dispatch(setUserEmail(data.email));
      void dispatch(fetchFavoritesAction());
    } catch {
      dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
      dispatch(setUserEmail(null));
    }
  }
);

export const loginAction = createAsyncThunk<void, AuthData, ThunkConfig>(
  'user/login',
  async ({ email, password }, { dispatch, extra: api }) => {
    const { data } = await api.post<AuthInfo>(APIRoute.Login, { email, password });
    saveToken(data.token);
    dispatch(setUserEmail(data.email));
    dispatch(requireAuthorization(AuthorizationStatus.Auth));
    void dispatch(fetchOffersAction());
    void dispatch(fetchFavoritesAction());
  }
);

export const logoutAction = createAsyncThunk<void, undefined, ThunkConfig>(
  'user/logout',
  async (_arg, { dispatch, extra: api }) => {
    try {
      await api.delete(APIRoute.Logout);
    } finally {
      dropToken();
      dispatch(setUserEmail(null));
      dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
      void dispatch(fetchOffersAction());
    }
  }
);
