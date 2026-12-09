import { useSelector } from "react-redux";

export function Child() {
  const user = useSelector((state) => state.user);

  return (
    <div>
      <h4>Child</h4>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}
