import React, { useState } from "react";

function App() {
  const [image, setImage] = useState("");

  async function getData() {
    try {
      const response = await fetch("https://api.thecatapi.com/v1/images/search");
      const data = await response.json();
      setImage(data[0].url);
      console.log("API DATA: ", data[0].url);
    } catch (error) {
      console.log("Error in Get API: ", error);
    }
  }

  return (
    <div>
      <h1>Hello From REST API</h1>
      <img src={image} alt="cat" width="300" />
      <br />
      <button onClick={getData}>Call</button>
    </div>
  );
}

export default App;