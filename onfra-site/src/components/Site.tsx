import Link from "next/link";
import { GITHUB_URL, SCAN_URL } from "@/lib/site";

const Mark = () => (
  <Link href="/" className="mark">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo-96.png" alt="" width={30} height={30} />
    OnFRA
  </Link>
);

export function Nav({ dark = false }: { dark?: boolean }) {
  return (
    <header className={dark ? "nav nav-dark" : "nav"}>
      <div className="wrap nav-row">
        <Mark />
        <nav aria-label="Main">
          <Link href="/#tools" className="nav-extra">Tools</Link>
          <Link href="/docs/payments" className="nav-extra">Pricing</Link>
          <Link href="/docs">Docs</Link>
          <Link href="/#connect" className="button button-small">Connect</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <Mark />
          <p>Financial intelligence for AI agents.</p>
        </div>
        <ul>
          <li><Link href="/docs">Docs</Link></li>
          <li><Link href="/docs/tools">Tools</Link></li>
          <li><Link href="/docs/payments">Pricing</Link></li>
        </ul>
        <ul>
          <li><a href="/llms.txt">llms.txt</a></li>
          <li><a href="/.well-known/mcp.json">MCP manifest</a></li>
          <li><a href="/SKILL.md">Skill file</a></li>
        </ul>
        <ul>
          {GITHUB_URL && <li><a href={GITHUB_URL}>GitHub</a></li>}
          <li><a href={SCAN_URL}>ERC-8004 agent #9219</a></li>
        </ul>
      </div>
      <p className="wrap footer-end">OnFRA reads public records on Celo. It is not financial advice.</p>
    </footer>
  );
}
