export enum PostsActionTypes {
  FETCH_REQUEST = "posts/FETCH_REQUEST",
  FETCH_SUCCESS = "posts/FETCH_SUCCESS",
  FETCH_FAILURE = "posts/FETCH_FAILURE",

  CREATE_REQUEST = "posts/CREATE_REQUEST",
  CREATE_SUCCESS = "posts/CREATE_SUCCESS",
  CREATE_FAILURE = "posts/CREATE_FAILURE",
}

export const fetchPostsRequest = () => ({
  type: PostsActionTypes.FETCH_REQUEST as const,
});

export const fetchPostsSuccess = (posts: any[]) => ({
  type: PostsActionTypes.FETCH_SUCCESS as const,
  payload: posts,
});

export const fetchPostsFailure = (error: string) => ({
  type: PostsActionTypes.FETCH_FAILURE as const,
  payload: error,
});

export const createPostRequest = (post: { title: string; body: string }) => ({
  type: PostsActionTypes.CREATE_REQUEST as const,
  payload: post,
});

export const createPostSuccess = (post: any) => ({
  type: PostsActionTypes.CREATE_SUCCESS as const,
  payload: post,
});

export const createPostFailure = (error: string) => ({
  type: PostsActionTypes.CREATE_FAILURE as const,
  payload: error,
});

export type PostsActions =
  | ReturnType<typeof fetchPostsRequest>
  | ReturnType<typeof fetchPostsSuccess>
  | ReturnType<typeof fetchPostsFailure>
  | ReturnType<typeof createPostRequest>
  | ReturnType<typeof createPostSuccess>
  | ReturnType<typeof createPostFailure>;
