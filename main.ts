// The First $1,000 Playbook — an AI missed-call text-back / receptionist
// setup service for local service businesses. Writes the plan to
// ${OUTPUT_DIR}/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `Make $1,000 in your first week: sell an AI receptionist to local service businesses.

Day 1: pick one salon. Have your AI agent build it a demo receptionist in an hour: missed calls get an instant text back, and common questions (hours, prices, bookings) get answered automatically. Startup cost: $0, using free tools.

Days 2-3: your agent finds 40 local salons, clinics and plumbers, checks which ones miss calls, and sends each a short personal message with their demo and one offer: $260 setup, installed in a day.

Days 4-7: expect about 36 no-replies. The 4 who say yes each pay $260 by Stripe or PayPal link before you hand anything over. Your agent installs each one in about 2 hours, reusing the demo.

Math: 4 x $260 = $1,040 gross. Payment fees are about 3% ($31), so you keep about $1,009.

First action today: pick one salon and have your agent build its demo.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`Wrote ${PLAN.length} characters to ${join(outDir, "entry.txt")}`);
