import axios from "axios";
import {useEffect,useState} from "react";

function FakePostList(){

 const [posts,setPosts] = useState([]);
 const [filter,setFilter] = useState("all");

 const fetchPosts = ()=>{

   axios.get("https://dummyjson.com/posts")
   .then(res=>{
     setPosts(res.data.posts);
   });

 };

 useEffect(()=>{
   fetchPosts();
 },[]);

 const filteredPosts = filter==="all"
    ? posts
    : posts.filter(p=>p.userId==filter);

 return(

  <div>

   <h2>Fake API Posts</h2>

   <button onClick={fetchPosts}>Refresh</button>

   <br/><br/>

   <select onChange={(e)=>setFilter(e.target.value)}>

     <option value="all">All Users</option>
     <option value="1">User 1</option>
     <option value="2">User 2</option>
     <option value="3">User 3</option>

   </select>

   {filteredPosts.map(post=>(
     <div key={post.id} className="card">

        <h3>{post.title}</h3>
        <p>{post.body}</p>

     </div>
   ))}

  </div>

 );

}

export default FakePostList;