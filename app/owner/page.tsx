import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { OwnerOrders } from "../components/OwnerOrders";

const OWNER_COOKIE = "typetech_owner";

export default function OwnerDashboardPage() {
  const c = cookies() as unknown as {
    get: (name: string) => { value: string } | undefined;
  };
  const isOwner = c.get(OWNER_COOKIE)?.value === "1";
  if (!isOwner) redirect("/owner/login");

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Orders Dashboard</h1>
          <p className="mt-1 text-sm text-zinc-600">
            View orders, payment status, and fulfillment progress.
          </p>
        </div>
        <form action="/api/owner/logout" method="post">
          <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800">
            Logout
          </button>
        </form>
      </div>

      <div className="mt-8">
        <OwnerOrders />
      </div>
    </main>
  );
}

