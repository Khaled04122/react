import { useState } from "react";

export default function Greeting() {
  const [userData, setUserData] = useState({
    name: "",
    age: 0,
    email: "",
    password: "",
  });

  const handleSubmit = () => {
    localStorage.setItem("name", userData.name);
    localStorage.setItem("age", userData.age);
    localStorage.setItem("email", userData.email);
    localStorage.setItem("password", userData.password);

    alert("submitted successfully");

    setUserData({
      name: "",
      age: 0,
      email: "",
      password: "",
    });
  };

  return (
    <>
      <h1>Hi, {userData.name}</h1>

      <input
        type="text"
        placeholder="enter your name"
        value={userData.name}
        onChange={(e) =>
          setUserData({ ...userData, name: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="enter your age"
        value={userData.age}
        onChange={(e) =>
          setUserData({ ...userData, age: e.target.value })
        }
      />

      <input
        type="email"
        placeholder="enter your email"
        value={userData.email}
        onChange={(e) =>
          setUserData({ ...userData, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="enter your password"
        value={userData.password}
        onChange={(e) =>
          setUserData({ ...userData, password: e.target.value })
        }
      />

      <button onClick={() => handleSubmit()}>
        Submit
      </button>
    </>
  );
}