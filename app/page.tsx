import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
              Go to Sign In page <Link className="text-blue-600 font-bold" href="/auth" >SignUp</Link>
              <Link className="text-teal-600 font-bold" href="/admin-dashboard" >Go to Admin Dashboard</Link>
    </div>
  );
}
