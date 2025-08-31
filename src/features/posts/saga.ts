import { call, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

import {
  PostsActionTypes,
  fetchPostsFailure,
  fetchPostsSuccess,
  createPostSuccess,
  createPostFailure,
  createPostRequest,
} from "./actions";

import { fetchPosts, postPosts } from "../../utils/api";

function* fetchPostsWorker(): SagaIterator {
  try {
    const resp = yield call(fetchPosts);

    yield put(fetchPostsSuccess(resp.data));
  } catch (error: any) {
    yield put(fetchPostsFailure(error.message));
  }
}

function* createPostWorker(
  action: ReturnType<typeof createPostRequest>
): SagaIterator {
  try {
    const response = yield call(postPosts, action.payload);
    yield put(createPostSuccess(response.data));
  } catch (error: any) {
    yield put(createPostFailure(error.message));
  }
}

export function* postsSaga(): SagaIterator {
  yield takeLatest(PostsActionTypes.FETCH_REQUEST, fetchPostsWorker);
  yield takeLatest(PostsActionTypes.CREATE_REQUEST, createPostWorker);
}
