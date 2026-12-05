import { Link, useNavigate } from "react-router-dom";
import { Bell, CalendarClock, HandCoins, Users } from "lucide-react";
import { NonCustodialNotice } from "../components/NonCustodialNotice";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-lg border border-line/30 bg-card p-8 sm:p-12">
        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-indigo-text/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-ok/10 blur-3xl" />

        <div className="relative grid gap-12 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-text/10 px-4 py-2 text-xs font-bold text-indigo-text uppercase tracking-wide border border-indigo-text/20">
              <Users size={14} /> Ajo / Esusu, organised
            </div>

            <h1 className="font-headline text-4xl leading-tight tracking-tight text-indigo-text sm:text-5xl font-extrabold">
              Save Together,
              <br />
              Take Turns
            </h1>
            <p className="text-lg text-ink-2">
              ContriPay helps your ajo group stay organised: who receives each round, who has paid, and friendly
              reminders before every due date.
            </p>

            <NonCustodialNotice />

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => navigate("/register")}
                className="rounded-lg bg-linear-to-br from-ok to-ok px-8 py-3 text-sm font-bold text-white uppercase tracking-wide shadow-card hover:opacity-90 active:scale-[0.98] transition-all"
              >
                Get Started
              </button>
              <button
                onClick={() => navigate("/login")}
                className="rounded-lg border border-line/30 bg-sunk/30 px-8 py-3 text-sm font-bold text-ink uppercase tracking-wide hover:bg-line/30 transition-all"
              >
                Login
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-line/30 bg-sunk/30 p-6 backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-card border border-line/30 p-4">
                <div className="flex items-center gap-3 text-ok">
                  <HandCoins size={20} />
                  <span className="text-sm font-bold uppercase tracking-wide">Pay Each Other</span>
                </div>
                <div className="mt-3 text-sm text-ink-3">
                  Each round, members send their contribution straight to the recipient's bank account.
                </div>
              </div>
              <div className="rounded-lg bg-card border border-line/30 p-4">
                <div className="flex items-center gap-3 text-indigo-text">
                  <Bell size={20} />
                  <span className="text-sm font-bold uppercase tracking-wide">Reminders</span>
                </div>
                <div className="mt-3 text-sm text-ink-3">Nudges 48 and 24 hours before each due date.</div>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-card border border-line/30 p-4">
              <div className="flex items-center gap-3 text-amber-400">
                <CalendarClock size={20} />
                <span className="text-sm font-bold uppercase tracking-wide">Clear Turns</span>
              </div>
              <div className="mt-3 text-sm text-ink-3">
                Everyone can see whose turn it is and whether the group admin has confirmed their payment.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Users,
            title: "Save with people you trust",
            desc: "Invite friends, family or colleagues. Only members can see a group.",
            color: "text-indigo-text",
          },
          {
            icon: HandCoins,
            title: "Confirmed by your admin",
            desc: "Members tap “I've sent my payment”; only the group admin can mark a contribution as paid.",
            color: "text-ok",
          },
          {
            icon: Bell,
            title: "Reliability score",
            desc: "Paying on time builds your score. Missed payments lower it.",
            color: "text-amber-400",
          },
        ].map((c) => (
          <div key={c.title} className="rounded-lg border border-line/30 bg-card p-6 hover:bg-sunk/30 transition-all">
            <c.icon className={c.color} size={24} />
            <div className="mt-4 font-headline text-lg font-bold text-ink">{c.title}</div>
            <div className="mt-2 text-sm text-ink-3">{c.desc}</div>
          </div>
        ))}
      </section>

      <footer className="space-y-2 pt-8 text-center text-xs text-ink-3">
        <div className="font-bold uppercase tracking-wide">
          A coordination and reminder tool for ajo groups. Money moves directly between members.
        </div>
        <Link to="/privacy" className="underline hover:text-indigo-text">
          Privacy notice
        </Link>
      </footer>
    </div>
  );
}
