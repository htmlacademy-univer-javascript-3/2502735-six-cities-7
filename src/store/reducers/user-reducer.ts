import { createReducer } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../../const';
import { requireAuthorization, setUserEmail } from '../action';

type UserState = {
  authorizationStatus: AuthorizationStatus;
  userEmail: string | null;
};

const initialState: UserState = {
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
};

const userReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUserEmail, (state, action) => {
      state.userEmail = action.payload;
    });
});

export default userReducer;
