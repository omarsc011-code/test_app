import Counter from "@/component/Counter";
import Link from "next/link"
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <Counter title="Counter 1" />
        <Counter title="Counter 2" />
        <Counter title="Counter 3" />
      </main>
      <Link href="/dashboard" className="underline">
        Dashboard
        </Link>
          </div>
  );
}
