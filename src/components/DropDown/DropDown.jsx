import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropDown({ postid }) {
 const queryClient =useQueryClient()
 const {mutate} = useMutation({
    mutationFn:deletePost,

    onSuccess:()=>{
      console.log("Successsss");

      queryClient.invalidateQueries(['allposts'])
            queryClient.invalidateQueries(['userpost'])

      
    },
    onError:()=>{
      console.log("errorrrrrr");
      
    }
  })





  async function deletePost() {
    try {
      const { data } = await axios.delete(
        `https://route-posts.routemisr.com/posts/${postid}`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        } 
      );
console.log(postid);
      console.log(data);
    } catch (error) {
      console.log(error.response?.data);
    }
  }
  return (
    <Dropdown dismissOnClick={false}>
      <DropdownItem className=" bg-sky-500 hover:bg-black" onClick={mutate}>
        DELETE
      </DropdownItem>
    </Dropdown>
  );
}