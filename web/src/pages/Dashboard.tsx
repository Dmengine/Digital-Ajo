import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Plus, ShieldCheck, Users, Zap, Link2 } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useQuery } from "@tanstack/react-query";
import { me as fetchMe } from "../api/auth.api";
import { browseGroups } from "../api/groups.api";
import { NonCustodialNotice } from "../components/NonCustodialNotice";

function Card({
  title,
  value,
  icon,
  children,
  accent = "primary",
}: {
  title: string;
  value?: string;
  icon: ReactNode;
  children?: React.ReactNode;
  accent?: "primary" | "secondary";
}) {
  const iconBg = accent === "secondary" ? "bg-ok/10 text-ok" : "bg-indigo-text/10 text-indigo-text";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-lg border border-line/30 bg-card p-6 shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-widest font-semibold text-ink-2">{title}</div>
          {value ? (
            <div className="mt-3 font-headline text-3xl font-extrabold text-ink">
              {value}
            </div>
          ) : null}
        </div>
        <div className={`rounded-xl p-3 ${iconBg}`}>{icon}</div>
      </div>
      {children ? <div className="mt-4">{children}</div> : null}
    </motion.div>
  );
}

export default function Dashboard() {
  const { user } = useAuthStore();

  const { data: meData } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: fetchMe,
  });

  const { data: groupsData } = useQuery({
    queryKey: ["groups", "browse", "dashboard-count"],
    queryFn: browseGroups,
  });

  const basicKycCompleted = meData?.user?.basicKycCompleted ?? user?.basicKycCompleted ?? false;
  const kycTier = meData?.user?.kycTier ?? user?.kycTier ?? 1;
  const bankConfirmed = meData?.user?.bankAccount?.confirmed ?? false;
  const activeGroups = groupsData?.groups?.length ?? 0;

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <section className="relative rounded-lg border border-indigo-text/20 bg-linear-to-br from-indigo-text/10 via-indigo-2/5 to-paper p-8 shadow-lg overflow-hidden">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-indigo-2/10 blur-[60px] rounded-full"></div>
        <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-ink-2 font-semibold">Your ajo groups</div>
            <h2 className="mt-2 text-4xl font-headline font-extrabold text-indigo-text tracking-tight">
              Good Morning, {user?.name ?? "Member"}
            </h2>
            <p className="mt-1 text-ink-2 text-sm">See whose turn it is and what you owe this round.</p>
          </div>
        </div>
      </section>

      <NonCustodialNotice />

      {/* Main Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card
          title="KYC Status"
          value={basicKycCompleted ? `Tier ${kycTier}` : "Not submitted"}
          icon={<ShieldCheck size={24} />}
          accent="primary"
        >
          <div className="mt-4 space-y-3">
            <p className="text-xs text-ink-2">
              {basicKycCompleted
                ? bankConfirmed
                  ? "Details submitted and bank account confirmed. You can create and join groups."
                  : "Details submitted. You can create and join groups."
                : "Submit your details and payout bank account to create or join groups."}
            </p>
            {!basicKycCompleted && (
              <Link
                to="/profile"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-linear-to-br from-ok to-ok text-white font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Add details
              </Link>
            )}
          </div>
        </Card>

        <Card title="Active Groups" value={String(activeGroups)} icon={<Users size={24} />} accent="secondary">
          <div className="mt-4">
            <Link
              to="/groups/browse"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-ink-3/30 text-indigo-text font-bold text-sm hover:bg-sunk transition-colors"
            >
              Browse Circles
            </Link>
            <p className="text-xs text-ink-2 mt-3">Join or create contribution groups.</p>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <section className="rounded-lg border border-line/30 bg-card p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h3 className="font-headline text-xl font-bold text-ink">Quick Actions</h3>
            <p className="text-ink-2 text-sm mt-1">Start your contribution journey in seconds.</p>
          </div>
          <div className="rounded-lg bg-ok/10 p-3 text-ok">
            <Zap size={20} />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            to="/groups/browse"
            className="group p-5 rounded-lg bg-sunk border border-line/30 hover:bg-sunk transition-colors"
          >
            <Users size={20} className="text-indigo-text mb-3" />
            <span className="font-semibold text-ink text-sm block">Browse Circles</span>
            <span className="text-xs text-ink-2 mt-1">Explore and join contribution groups.</span>
          </Link>

          <Link
            to="/groups/create"
            className="group p-5 rounded-lg bg-sunk border border-line/30 hover:bg-sunk transition-colors"
          >
            <Plus size={20} className="text-indigo-text mb-3" />
            <span className="font-semibold text-ink text-sm block">Create Group</span>
            <span className="text-xs text-ink-2 mt-1">Start your own contribution circle.</span>
          </Link>

          <Link
            to="/join"
            className="group p-5 rounded-lg bg-sunk border border-line/30 hover:bg-sunk transition-colors"
          >
            <Link2 size={20} className="text-ok mb-3" />
            <span className="font-semibold text-ink text-sm block">Join with Invite</span>
            <span className="text-xs text-ink-2 mt-1">Use an invite code from a group admin.</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

