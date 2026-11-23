import { badRequest, isEvmAddress } from "@/lib/agent/validate";
import { getPlatformStats, getWalletStats } from "@/lib/db/stats";
import { trackApiEvent } from "@/lib/db/events";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const walletAddress = searchParams.get("walletAddress")?.trim();

  try {
    if (walletAddress) {
      if (!isEvmAddress(walletAddress)) {
        return badRequest("walletAddress must be a valid 0x-prefixed EVM address.");
      }
      const stats = await getWalletStats(walletAddress);
      return Response.json(stats);
    }

    const stats = await getPlatformStats();
    return Response.json(stats);
  } catch (error) {
    console.error("[stats] Failed to load stats:", error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Failed to load stats." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const walletAddress = body?.walletAddress?.trim();
    const format = body?.format ?? "pdf";
    const period = body?.period ?? "3M";

    await trackApiEvent({
      endpoint: "statement_export",
      status: "success",
      walletAddress: walletAddress && isEvmAddress(walletAddress) ? walletAddress : undefined,
      metadata: { format, period, via: "dashboard" }
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("[stats/track] Failed to record statement export:", error);
    return Response.json({ success: false }, { status: 500 });
  }
}
