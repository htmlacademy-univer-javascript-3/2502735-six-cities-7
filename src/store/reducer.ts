import { combineReducers } from '@reduxjs/toolkit';
import commentReducer from './reducers/comment-reducer';
import offersReducer from './reducers/offers-reducer';
import userReducer from './reducers/user-reducer';

const rootReducer = combineReducers({
  offers: offersReducer,
  user: userReducer,
  comment: commentReducer,
});

export default rootReducer;
