import UserAvatar from "./UserAvatar";

const UserInfo = ({ currentUser, theme }) => {
  return (
    <div>
      <UserAvatar currentUser={currentUser} theme={theme} />
    </div>
  );
};

export default UserInfo;
