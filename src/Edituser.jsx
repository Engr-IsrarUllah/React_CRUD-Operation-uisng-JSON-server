import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function Edituser() {
  const [Name, setName] = useState("");
  const [Age, setAge] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  console.log(id);

  useEffect(() => {
    editUsrs();
  }, []);

  const url = "http://localhost:3000/users/" + id;

  async function editUsrs() {
    let response = await fetch(url);
    response = await response.json();
    setName(response.Name);
    setAge(response.Age);
  }
  async function updateUsers() {
    console.log(Name, Age);
    let response = await fetch(url,{
        method: "PUT",
        body: JSON.stringify({Name,Age})
    })
    response = await response.json()
    navigate("/");
  }
  return (
    <div>
      <h1 className="text-center m-3">Edit User Details</h1>
      <div className="text-center m-3">
        <input
          className="border"
          type="text"
          placeholder="Enter the name"
          value={Name}
          onChange={(event) => setName(event.target.value)}
        />
        <br />
        <input
          className="border mt-2"
          type="text"
          placeholder="Enter the Age"
          value={Age}
          onChange={(event) => setAge(event.target.value)}
        />
        <br />
        <div>
          <button
            className="mt-4 border hover:bg-gray-300"
            onClick={() => updateUsers()}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
export default Edituser;
