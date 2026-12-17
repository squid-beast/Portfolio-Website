import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[46rem] px-6 py-16 sm:py-28">
      <h1 className="font-medium">Page not found</h1>
      <p className="mt-5">
        There is nothing at this address. <Link href="/">Go to the overview</Link>
      </p>
    </main>
  );
}
