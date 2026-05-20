import { getStore } from "@/lib/store";
import { AdminPanel } from "@/components/AdminPanel";

export const metadata = {
  title: "Panel Kontrol",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const store = await getStore();
  return (
    <div className="admin-page">
      <div className="container">
        <AdminPanel initialStore={store} />
      </div>
    </div>
  );
}
