import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { joinGroupByInvite } from "../api/groups.api";
import { getAxiosErrorMessage } from "../utils/apiErrors";
import { useAuthStore } from "../store/authStore";

export default function Join() {
  const navigate = useNavigate();
  useAuthStore(); // reactivity

  const [params] = useSearchParams();
  const inviteFromLink = params.get("code") ?? "";

  const [inviteCode, setInviteCode] = useState(inviteFromLink);
  const [autoTried, setAutoTried] = useState(false);

  const joinMut = useMutation({
    mutationFn: (code: string) => joinGroupByInvite(code),
    onSuccess: (res) => {
      const group = (res as any).group;
      const groupId = group?._id;
      if (groupId) navigate(`/groups/${groupId}`);
      else navigate("/groups/browse");
    },
  });

  useEffect(() => {
    if (!autoTried && inviteFromLink.trim()) {
      setAutoTried(true);
      joinMut.mutate(inviteFromLink);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inviteFromLink]);

  const isJoining = joinMut.isPending;

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div className="relative">
        <div className="absolute -inset-1 bg-linear-to-r from-indigo-text/20 to-ok/10 blur-2xl opacity-50 pointer-events-none"></div>
        <div className="relative rounded-lg border border-line/30 bg-card p-6">
          <h1 className="font-headline text-3xl font-extrabold text-indigo-text tracking-tight">Join via Invite Link</h1>
          <p className="mt-2 text-sm text-ink-3">
            This is invite-only. Enter the code shared by the group creator.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-line/30 bg-card p-6">
        <div className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-wider text-ink-3">Invite Code</label>
          <input
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
            className="w-full rounded-lg border border-line/30 bg-sunk px-4 py-3 text-ink placeholder:text-ink-3 outline-none focus:ring-2 focus:ring-indigo-text/40 transition-all font-semibold tracking-widest"
            placeholder="e.g. 3F2A9B..."
          />

          {joinMut.isError ? (
            <div className="rounded-lg border border-bad/20 bg-bad/10 px-4 py-3 text-sm text-bad font-bold">
              {getAxiosErrorMessage(joinMut.error)}
            </div>
          ) : null}

          <button
            disabled={isJoining || inviteCode.trim().length < 1}
            onClick={() => joinMut.mutate(inviteCode)}
            className="w-full rounded-lg bg-linear-to-br from-ok to-ok px-6 py-3 text-sm font-bold text-white uppercase tracking-wide hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 shadow-card"
          >
            {isJoining ? "Joining..." : "Join Circle"}
          </button>
        </div>
      </div>
    </div>
  );
}

