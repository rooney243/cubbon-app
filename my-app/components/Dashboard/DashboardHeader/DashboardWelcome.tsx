'use client'
import { authClient } from "@/lib/auth-client";

const DashboardWelcome =  () => {
    const {data}= authClient.useSession()
console.log(data);

  return (
    <div className="relative isolate overflow-hidden rounded-xl bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-100 px-6 py-7">
      <svg
        className="absolute right-0 top-0 -z-10 h-full w-1/2 opacity-70"
        viewBox="0 0 600 200"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M100 200C220 150 250 30 380 20C470 10 520 80 600 45V200H100Z"
          fill="#BFDBFE"
          fillOpacity=".55"
        />
        <path
          d="M220 200C330 145 380 65 470 75C525 80 560 115 600 100V200H220Z"
          fill="#93C5FD"
          fillOpacity=".35"
        />
      </svg>

      <div className="relative">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Welcome back, {data?.user?.name || "there"} 👋
        </h1>

        <p className="mt-1 text-sm text-slate-600">
          Here&apos;s your workspace overview.
        </p>
      </div>
    </div>
  )
}

export default DashboardWelcome