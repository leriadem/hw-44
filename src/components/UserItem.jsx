import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import UserProfile from './UserProfile';

const UserItem = ({ userId }) => {
  const { users } = useContext(AppContext);

  const user = useMemo(() => users.find((u) => u.id === userId), [users, userId]);

  if (!user) return null;

  return (
    <li style={{ marginBottom: 12 }}>
      <div style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }}>
        <strong>{user.name}</strong>
        <div style={{ marginTop: 6 }}>
          <UserProfile />
        </div>
      </div>
    </li>
  );
};

export default React.memo(UserItem);