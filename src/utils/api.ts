
import type { CreatePostRequestBody } from "./types";

const BASE_API_URL = "https://jsonplaceholder.typicode.com/"
export const getUsers = async()=>{
  const res = fetch(`${BASE_API_URL}/users`);
  console.log(res,"data");
  return (await res).json()
  
}

export const getPosts = async()=>{
  const res = await fetch(`${BASE_API_URL}/posts`)
  return res.json();
}
export const createPost=async(body:CreatePostRequestBody)=>{
  const res = await  fetch(`${BASE_API_URL}/posts`,{
    method:"POST",
    body:JSON.stringify(body),
    headers:{
      "content-Types":"Application/json; charset=UTF-8",
    },
  })
  return res.json()
 }