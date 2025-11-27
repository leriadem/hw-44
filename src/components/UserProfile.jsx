import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const UserProfile = () => {
  const { users } = useContext(AppContext);

  return (
    <div className="profile-box">
      <h3>Інформація</h3>
      <p>Кількість користувачів: {users.length}</p>
    </div>
  );
};

export default UserProfile;
