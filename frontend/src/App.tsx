import React, { useState } from 'react'
import type { FormEvent, ChangeEvent } from "react";

type UserFormData = {
  name: string;
  age: number;
}

function App() {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [res, setRes] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData: UserFormData = {
      name,
      age: Number(age)
    }

    const response = await fetch("/api/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    try {
      const result = await response.json();
      setRes(result.name);
    } catch (e) {
      alert("Error: " + e);
    }
    
  };

  return (
    <form 
      className="flex flex-col items-center justify-center min-h-screen bg-gray-100"
      onSubmit={handleSubmit}
    >
      <div className="m-2 flex items-center justify-center">
        <label 
          htmlFor="name">
            Nama:
        </label>
        <input 
          type="text" 
          id="name" 
          className="text-black ml-4 p-1"
          value={name}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
        ></input>
      </div>
      <div className="m-2 flex items-center justify-center">
        <label htmlFor="age">Umur:</label>
        <input 
          type="number" 
          id="age" 
          className="text-black ml-4 p-1"
          value={age}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setAge(e.target.value)}
        ></input>
      </div>
      <button
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        type="submit"
      >
        Submit
      </button>
      <div>{res}</div>
    </form>
  )
}

export default App
