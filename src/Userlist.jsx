import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function Userlist() {
  const [user, setUser] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    getUser();
  }, []);

  const url = "http://localhost:3000/users";

  async function getUser() {
    //const url = "https://dummyjson.com/users";
    let response = await fetch(url);
    response = await response.json();
    setUser(response);
  }
  console.log(user);

  async function deleteUser(id) {
    let response = await fetch(url + "/" + id, {
      method: "Delete",
    });
    response = await response.json();
    if (response) {
      alert("Record deleted");
    } else {
      alert("Something wrong");
    }
    getUser();
    console.log(id);
  }
  
  function editUser(id){
    navigate("/edit/"+id);
  }

  return (
    <div>
      <div className="flex bg-gray-600 text-white font-bold text-sm uppercase rounded-t-lg shadow">
        <div className="w-1/2 p-3">Name</div>
        <div className="w-1/2 p-3">Age</div>
        <div className="w-1/2 p-3">Action</div>
      </div>

      {user &&
        user.map((users) => (
          <ul
            key={users.id}
            className="flex border-b border-gray-200 bg-white hover:bg-indigo-50 transition duration-150"
          >
            <li className="w-1/2 p-3 text-gray-900 font-medium">
              {users.Name}
            </li>
            <li className="w-1/2 p-3 text-gray-500">{users.Age}</li>
            <li className="w-1/2 p-3 text-gray-500 ">
              <button
                onClick={() => deleteUser(users.id)}
                className="w-1/4 border  hover:text-red-600 m-1" 
              >
                Delete
              </button>
               <button onClick={() => editUser(users.id)} className="w-1/4 border hover:text-blue-600">Edit</button>
            </li>
          </ul>
        ))}
    </div>
  );
}

export default Userlist;
//   ===  ==  = +++++++   ++  +   \\\\\||||   ||  |
