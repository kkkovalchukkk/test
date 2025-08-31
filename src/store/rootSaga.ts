import { all } from "redux-saga/effects";
import { postsSaga } from "../features/posts/saga";

export function* rootSaga() {
  yield all([postsSaga()]);
}
