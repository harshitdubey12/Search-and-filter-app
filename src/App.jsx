import { useState } from "react";

function App(){

  const [search,setSearch] = useState("");

  const users = [
    "Harshit",
    "Rahul",
    "Ankit",
    "Aman",
    "Rohan",
    "Neha",
    "Pooja"
  ];

  const filtereddata = users.filter(user=>
    user.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginLeft:"550px"
      }}
    >
      <div style={{
        textAlign: "center",
        background: "black",
        padding: "20px",
        borderRadius: "8px",
        width: "300px"
      }} >
        <h1>Search Users</h1>

        <input
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          placeholder="Search name..."
        />

        <ul>
          {filtereddata.map((user,index)=>(
            <li key={index}>{user}</li>
          ))}
        </ul>
      </div>
    </div>
  );


}
export default App;