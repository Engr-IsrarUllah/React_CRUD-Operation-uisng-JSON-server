import { NavLink, Route, Routes } from "react-router";
import UserAdd from "./UserAdd";
import Userlist from "./Userlist";
import Edituser from "./Edituser";

function App() {
  return (
    <div>
      <div className=" w-80 h-10 ml-10 mt-2 mb-1 flex p-2 justify-between hover:bg-gray-200 rounded-2xl">
        <NavLink to = "/" className="hover:text-green-700">List</NavLink>
        <NavLink to = "/add" className="hover:text-green-700">AddUser</NavLink>
      </div>
      <div>
        <Routes>
          <Route path = "/" element = {<Userlist/>}/>
          <Route path = "/add" element = {<UserAdd/>}/>
          <Route path="/edit/:id" element = {<Edituser/>}/>
        </Routes>
      </div>
    </div>
  ); 
  
}

export default App;
//   ===  ==  = +++++++   ++  +   \\\\\||||   ||  |
