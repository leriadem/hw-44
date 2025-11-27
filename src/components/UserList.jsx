import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import UserProfile from "./UserProfile";

const UserList = () => {
  const { users } = useContext(AppContext);

  return (
    <div className="container">
      <h2>Список користувачів</h2>

      {users.map((user, index) => (
        <div key={index} className="user-card">
          <div className="user-name">{user.name}</div>
          <div className="user-email">{user.email}</div>
        </div>
      ))}

      <UserProfile />
    </div>
  );
};

export default UserList;
