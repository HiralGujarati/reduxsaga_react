import { useQuery, useMutation } from "@tanstack/react-query";
import { createPost, getPosts, getUsers } from "./utils/api";
import type { PostsRequestHttpData, UserResponseData } from "./utils/types";
import { useState } from "react";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Loading from "./common/Loading";

function App() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const User_Id = 2424;

  const {
    data: usersData,
    error: usersError,
    isLoading: isUsersLoading,
  } = useQuery<UserResponseData[]>({
    queryKey: ["getUsers"],
    queryFn: getUsers,
  });
  const {
    data: postsData,

    refetch: refetchGetPosts,
    isLoading: isPostsLoading,
  } = useQuery<PostsRequestHttpData[]>({
    queryKey: ["getPosts"],
    queryFn: getPosts,
  });

  const { mutate: createPostMutation } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      console.log("onSuccess");
      queryClient.invalidateQueries({ queryKey: ["getPosts"] });
      queryClient.invalidateQueries({ queryKey: ["getUsers"] });
    },
  });

  if (usersError && !isUsersLoading) {
    return <div>An error is occurred while fetching users...</div>;
  }

  return (
    <div>
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            createPostMutation({
              title: title,
              body: body,
              userId: User_Id,
            });
            refetchGetPosts();
          }}
        >
          <Box
            sx={{
              display: "grid",
              alignItems: "center",
              textAlign: "center",
              width: "200px",
              maxWidth: "250px",
            }}
          >
            <TextField
              type="text"
              name="title"
              label="Title"
              variant="outlined"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <br />
            <TextField
              type="text"
              name="body"
              label="Body"
              variant="outlined"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <Button
              variant="outlined"
              type="submit"
              color="inherit"
              sx={{ mt: 2 }}
            >
              Submit
            </Button>
          </Box>
        </form>
      </div>

      <div>
        {!isPostsLoading &&
          postsData &&
          postsData.map((post) => (
            <div key={post.id}>
              <h1>{post.title}</h1>
              <h3>{post.body}</h3>
            </div>
          ))}
      </div>
      {!isUsersLoading && usersData ? (
        <div>
          {usersData.map((user) => (
            <div key={user.id}>
              <Table>
                <TableBody>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.email}</TableCell>
                </TableBody>
              </Table>
            </div>
          ))}
        </div>
      ) : (
        <>
          <Loading />
        </>
      )}
    </div>
  );
}

export default App;
