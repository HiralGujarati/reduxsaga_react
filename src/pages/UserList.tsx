/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const UserList = () => {
  const userDisplayList = useSelector((state: any) => state.user.userList);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: "USER_LIST_DISPLAY" });
  }, [dispatch]);

  const renderUserList: any = () => {
    console.log("userDisplayList", userDisplayList);

    const data = userDisplayList.map((item: any) => {
      // console.log("item", item);
      return (
        <TableRow key={item.id}>
          <TableCell>{item.id}</TableCell>
          <TableCell>{item.title}</TableCell>
          <TableCell>{item.completed ? "true" : "false"}</TableCell>
        </TableRow>
      );
    });
    return data;
  };

  return (
    <>
      <h1>userList</h1>
      <Table>
        <TableHead>
          <TableCell>UserId</TableCell>
          <TableCell>Title</TableCell>
          <TableCell>Completed</TableCell>
        </TableHead>
        <TableBody>{renderUserList()}</TableBody>
      </Table>
    </>
  );
};

export default UserList;
