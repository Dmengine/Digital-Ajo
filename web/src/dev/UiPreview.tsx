/**
 * DEV ONLY component preview (/dev/ui). Not included in production builds.
 * Uses generic placeholder people, not real or design sample data.
 */
import { useState } from "react";
import { Bell, Check, Plus, Send } from "lucide-react";
import {
  AjoCircle,
  AjoCircleLegend,
  Amount,
  AppShell,
  Avatar,
  AvatarStack,
  Button,
  CollectorCard,
  ConfirmDialog,
  GroupCard,
  Input,
  MemberList,
  MemberRow,
  Note,
  ReliabilityRing,
  Segmented,
  StatusPill,
} from "../components/ui";

const P = (n: number) => ({ id: `placeholder-${n}`, name: `Member ${String.fromCharCode(64 + n)} Placeholder` });
const people = Array.from({ length: 8 }, (_, i) => P(i + 1));

export default function UiPreview() {
  const [freq, setFreq] = useState<"weekly" | "monthly">("monthly");
  const [open, setOpen] = useState(false);
  return (
    <AppShell onSignOut={() => undefined}>
      <h1 className="t-xl">Component preview</h1>
      <p className="c2 m-0">Dev only. Placeholder data.</p>

      <section className="flex flex-wrap items-center gap-3">
        <Button variant="primary" size="l">Primary</Button>
        <Button variant="line" size="l">Outline</Button>
        <Button variant="soft" size="l" icon={<Send />}>Soft</Button>
        <Button variant="ok" size="l" icon={<Check strokeWidth={2.6} />}>Confirm</Button>
        <Button variant="gold" size="l">Gold</Button>
        <Button variant="text">Text</Button>
        <Button variant="primary" icon={<Plus />}>Medium</Button>
      </section>

      <section className="flex flex-wrap gap-2">
        <StatusPill kind="paid" />
        <StatusPill kind="waiting" label="Waiting for admin" />
        <StatusPill kind="none" />
        <StatusPill kind="missed" />
        <StatusPill kind="collecting" />
        <StatusPill kind="admin" />
      </section>

      <section className="flex flex-wrap items-center gap-6">
        <span className="t-xl">Title XL</span>
        <span className="t-l">Title L</span>
        <span className="t-m">Title M</span>
        <span className="t-s">Title S</span>
        <Amount value={350000} size="xl" />
        <Amount value={350000} size="l" />
        <Amount value={50000} size="m" />
        <span className="body">Body</span>
        <span className="sm c2">Small</span>
        <span className="xs c3">Extra small</span>
      </section>

      <section className="flex flex-wrap items-center gap-4">
        <Avatar {...people[0]} size="s" />
        <Avatar {...people[1]} />
        <Avatar {...people[2]} size="l" />
        <Avatar {...people[3]} size="xl" />
        <AvatarStack people={people} />
        <ReliabilityRing score={92} />
        <ReliabilityRing score={60} size={92} track="var(--card)" />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-[20px] bg-card p-6 shadow-card">
          <Input label="Group name" placeholder="For example, shop owners on your street" />
          <Input label="Each member puts in" amount prefix={<span className="amt amt-m">₦</span>} defaultValue="50,000" />
          <Input label="Phone number" prefix="+234" hint="We'll confirm your phone with a code." />
          <Input label="Email" error="Enter a valid email" defaultValue="not-an-email" />
          <div className="flex flex-col gap-2">
            <span className="label">How often</span>
            <Segmented label="How often" value={freq} onChange={setFreq} options={[{ value: "weekly", label: "Weekly" }, { value: "monthly", label: "Monthly" }]} />
          </div>
          <Note>Only confirm after the collector tells you the money is in their account.</Note>
          <Note tone="gold">Warning style used in the confirm sheet.</Note>
        </div>

        <div className="flex flex-col gap-4">
          <CollectorCard
            collector={{ userId: people[2].id, name: people[2].name }}
            amount={50000}
            dueAt={new Date(Date.now() + 16 * 864e5).toISOString()}
            bank={{ accountNumber: "0000000000", accountName: "PLACEHOLDER NAME", bankName: "Test Bank", confirmed: true }}
          />
          <CollectorCard heading="Collecting this round" collector={{ userId: people[4].id, name: people[4].name }} bank={null} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3.5 rounded-[20px] bg-card px-4 py-5 shadow-card">
          <AjoCircle
            members={people.map((p, i) => ({ userId: p.id, name: p.name, order: i + 1, hasReceived: i < 2 }))}
            currentRound={3}
            potAmount={350000}
            meId={people[5].id}
          />
          <AjoCircleLegend />
        </div>
        <div className="flex flex-col gap-4">
          <MemberList>
            <MemberRow userId={people[2].id} name={people[2].name} meta="Collecting this round" collecting />
            <MemberRow userId={people[0].id} name={people[0].name} meta="Paid · confirmed" status="confirmed" isAdmin />
            <MemberRow userId={people[1].id} name={people[1].name} meta="Says they sent it 2 hours ago" status="marked_paid" isAdmin onConfirm={() => setOpen(true)} />
            <MemberRow userId={people[3].id} name={people[3].name} meta="Collects in round 4, not paid yet" status="pending" isAdmin onConfirm={() => setOpen(true)} />
            <MemberRow userId={people[6].id} name={people[6].name} meta="Member view" status="defaulted" />
          </MemberList>
          <GroupCard
            to="#"
            name="Placeholder group"
            contributionAmount={50000}
            frequency="monthly"
            memberCount={8}
            people={people}
            round={{ number: 3, total: 8 }}
            paid={{ confirmed: 5, total: 7 }}
            footer={<><Bell /> Footer line</>}
          />
        </div>
      </section>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        member={{ userId: people[1].id, name: people[1].name, status: "marked_paid", markedPaidAt: new Date(Date.now() - 2 * 36e5).toISOString(), reference: "REF-0000" }}
        amount={50000}
        collector={{ name: people[2].name, bankName: "Test Bank" }}
        round={{ number: 3, total: 8 }}
        onConfirm={() => setOpen(false)}
      />
      <Button variant="ok" onClick={() => setOpen(true)} className="self-start">Open confirm dialog</Button>
    </AppShell>
  );
}
