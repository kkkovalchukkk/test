import { PostsActionTypes, type PostsActions } from "./actions";
import type { PostsState } from "./types";

const initialState: PostsState = {
  data: [],
  isLoading: false,
  isError: false,
};

export function postsReducer(
  state = initialState,
  action: PostsActions
): PostsState {
  switch (action.type) {
    case PostsActionTypes.FETCH_REQUEST:
      return { ...state, isLoading: true, isError: false };

    case PostsActionTypes.FETCH_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case PostsActionTypes.FETCH_SUCCESS:
      return { ...state, isLoading: false, data: action.payload };

    case PostsActionTypes.CREATE_REQUEST:
      return { ...state, isLoading: true, isError: false };

    case PostsActionTypes.CREATE_FAILURE:
      return { ...state, isLoading: false, isError: true };

    case PostsActionTypes.CREATE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        data: [action.payload, ...state.data],
      };
      
    default:
      return state;
  }
}
