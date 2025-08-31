import axios from "axios";

const BASE_URL = "https://68b4646345c90167877040da.mockapi.io/posts";

export function fetchPosts() {
  return axios.get(`${BASE_URL}`);
}

export function postPosts(post: { title: string; text: string }) {
  return axios.post(BASE_URL, post);
}
