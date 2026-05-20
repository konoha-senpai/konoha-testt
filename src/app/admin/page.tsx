import { getStore } from "@/lib/store";
import { AdminPanel } from "@/components/AdminPanel";

export const metadata = {
  title: "Panel Kontrol",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const store = getStore();
  return (
    <div className="admin-page">
      <div className="container">
        <AdminPanel initialStore={store} />
      </div>
    </div>
  );
}
