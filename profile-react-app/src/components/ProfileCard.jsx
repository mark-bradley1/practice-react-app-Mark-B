import React from "react";

function ProfileCard({ name, age, bio }) {
  return (
    <div id="card">
      <h2>{name}</h2>
      <p>
        <strong>Age: </strong>
        {age}
      </p>
      <p>{bio}</p>
    </div>
  );

  const styles = {
    card: {
      border: "1px solid #ccc",
      padding: "16px",
      margin: "10px",
      borderRadius: "8px",
      width: "250px",
      boxShadow: "0 0 8px rgba(0,0,0,0.1)",
    },
  };
}

export default ProfileCard;
