import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";
import { useAuthStore } from "./useAuthStore";
import { toast } from "react-toastify";
import { Notes } from "./Notes";

export function App() {
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const clearRecords = useStudentStore((s) => s.clearRecords);
  const navigate = useNavigate();

  const displayName = user?.user_metadata?.name ?? user?.email ?? "";

  async function handleLogout() {
    try {
      const result = await signOut();
      if (result?.success) {
        clearRecords?.();
        toast.success("Signed out successfully");
        navigate("/");
      } else {
        toast.error(result?.message ?? "Failed to sign out");
      }
    } catch (error) {
      toast.error(error?.message ?? "An unexpected error occurred");
    }
  }

  return (
    <div className="hf fy" style={{ gap: "0px" }}>
      <header className="h5 bg50 fxc jsb p2">
        <div>Logo</div>
        <div className="fxc jsb">
          {displayName}
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <section>
        <Notes />
      </section>
    </div>
  );
}