import Link from "next/link";
import { Footer, Nav } from "@/components/Site";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="wrap section missing">
        <h1>This page isn&apos;t here</h1>
        <p>It may belong to the earlier site. The docs cover everything OnFRA does now.</p>
        <Link href="/docs" className="button">Open the docs</Link>
      </main>
      <Footer />
    </>
  );
}
