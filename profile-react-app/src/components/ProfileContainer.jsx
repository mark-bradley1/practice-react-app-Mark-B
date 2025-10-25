import React from "react";
import ProfileCard from "./ProfileCard";

function ProfileContainer() {
  const profiles = [
    {
      name: "Benjamin Franklin",
      age: 28,
      bio: "Frontend developer who loves React and UI design.",
    },
    {
      name: "George Washington",
      age: 35,
      bio: "Full-stack engineer passionate about backend performance.",
    },
    {
      name: "Thomas Madison",
      age: 22,
      bio: "Student learning JavaScript and modern web technologies.",
    },
  ];

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>User Profiles</h1>
      <div id="container">
        {profiles.map((profile, index) => (
          <ProfileCard
            key={index}
            name={profile.name}
            age={profile.age}
            bio={profile.bio}
          />
        ))}
      </div>
    </div>
  );
}

export default ProfileContainer;
