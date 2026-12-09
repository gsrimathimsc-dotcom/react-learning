import { Parent } from "./Parent";

export function GrandParent() {
  
  return (
    <div >
      <h2>GrandParent</h2>
      <Parent user={user} />
    </div>
  );
}