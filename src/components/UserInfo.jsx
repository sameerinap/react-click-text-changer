function UserInfo() {
  const user = {
    name: "John Doe",
    age: 28,
    nationality: "American",
    state: "New York"
  };

  return (
    <div className="user-info">
      <h2>User Information</h2>
      <p><strong>Username:</strong> {user.name}</p>
      <p><strong>Age:</strong> {user.age}</p>
      <p><strong>Nationality:</strong> {user.nationality}</p>
      <p><strong>State:</strong> {user.state}</p>
    </div>
  );
}

export default UserInfo;
