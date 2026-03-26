import {Link} from "react-router-dom";

function Dashboard(){

 return(

  <div>

   <h1>News Portal Dashboard</h1>

   <Link to="/local-users">Local Users</Link>

   <br/>

   <Link to="/users-api">Users API</Link>

   <br/>

   <Link to="/posts">Fake API Posts</Link>

  </div>

 );

}

export default Dashboard;