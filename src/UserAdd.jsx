import { useState } from "react";

function UserAdd() {
  const [Name, setName] = useState("");
  const [Age, setAge] = useState("");

  const Adduser = async () => {
    // const AgeAsNumber = parseInt(Age, 10);
    const url = "http://localhost:3000/users";
    let response = await fetch(url, {
      method: "Post",
      body: JSON.stringify({ Name, Age }),
    });
    response = response.json();
    if (response) {
      alert("User added");
    } else {
      alert("Something wrong");
    }
  };
  return (
    <div className="text-center m-3">
      <input
        className="border"
        type="text"
        placeholder="Enter the name"
        onChange={(event) => setName(event.target.value)}
      />
      <br />
      <input
        className="border mt-2"
        type="text"
        placeholder="Enter the Age"
        onChange={(event) => setAge(event.target.value)}
      />
      <br />
      <button onClick={Adduser} className="border bg-cyan-700 mt-4">
        Add User
      </button>
    </div>
  );
}
export default UserAdd;
