import { useReducer } from "react";
import { Children, createContext } from "react";

export const PostList = createContext({
  postList: {},
  addPost: () => {},
  deletePost: () => {},
});
const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (post) => post.id !== action.payload.postid
    );
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currPostList];
  }
  return newPostList;
};
const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    DEFAULT_POST_LIST
  );
  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    console.log(`${userId} ${postTitle} ${postBody} ${reactions} ${tags}`);
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: postTitle,
        body: postBody,
        reactions: reactions,
        userId: userId,
        tags: tags,
      },
    });
  };
  const deletePost = (postid) => {
    dispatchPostList({ type: "DELETE_POST", payload: { postid } });
  };
  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};
const DEFAULT_POST_LIST = [
  {
    id: "1",
    like: 5,
    title: "Going To Mumbai",
    body: "hi I am going to mumbai for may vacation",
    reactions: 6,
    userId: "user-11",
    tags: ["vacation", "mumbai", "enjoy"],
  },
  {
    id: "2",
    title: "Going To Goa",
    body: "hi I am going to Goa for may vacation",
    reactions: 18,
    userId: "user-12",
    tags: ["vacation", "mumbai", "enjoy", "fun"],
  },
];
export default PostListProvider;
