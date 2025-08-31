export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface PostsState {
  data: Post[];
  isLoading: boolean;
  isError: boolean;
}
