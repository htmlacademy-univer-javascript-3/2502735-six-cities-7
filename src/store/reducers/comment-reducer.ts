import { createReducer } from '@reduxjs/toolkit';
import { postReviewAction } from '../api-actions';

type CommentState = {
  isCommentSending: boolean;
};

const initialState: CommentState = {
  isCommentSending: false,
};

const commentReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(postReviewAction.pending, (state) => {
      state.isCommentSending = true;
    })
    .addCase(postReviewAction.fulfilled, (state) => {
      state.isCommentSending = false;
    })
    .addCase(postReviewAction.rejected, (state) => {
      state.isCommentSending = false;
    });
});

export default commentReducer;
