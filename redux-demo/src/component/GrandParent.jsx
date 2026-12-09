import { Parent } from "./Parent";

export function GrandParent() {
  const user = { name: "Srimathi", role: "Trainer" };

  return (
    <div >
      <h2>GrandParent</h2>
      <Parent user={user} />
    </div>
  );
}