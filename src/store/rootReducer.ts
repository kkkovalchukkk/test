import { combineReducers } from "redux";
import { postsReducer } from "../features/posts/reducer";

export const rootReducer = combineReducers({
  posts: postsReducer,
});
