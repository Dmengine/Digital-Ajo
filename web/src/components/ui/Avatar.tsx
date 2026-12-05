import { initials } from "./format";

/** Fixed avatar palette from the design (h1..h8). Same in light and dark mode. */
export const AVATAR_COLORS = ["#5B6BD6", "#D9774B", "#2E9C78", "#B4558E", "#C9962B", "#4C8FC4", "#7A62C9", "#3F4A73"];

export function avatarColor(id?: string | null): string {
  const s = id ?? "";
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

const SIZES = { s: "size-[30px] text-[11px]", m: "size-10 text-[13px]", l: "size-[52px] text-base", xl: "size-[76px] text-2xl" };

export function Avatar({
  id,
  name,
  size = "m",
  className = "",
  imageUrl,
}: {
  id?: string | null;
  name?: string | null;
  size?: keyof typeof SIZES;
  className?: string;
  imageUrl?: string | null;
}) {
  const base = `grid flex-none place-items-center rounded-full font-bold tracking-[.2px] text-white ${SIZES[size]} ${className}`;
  if (imageUrl) return <img src={imageUrl} alt="" className={`${base} object-cover`} />;
  return (
    <span className={base} style={{ background: avatarColor(id) }} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function AvatarStack({
  people,
  max = 3,
  size = "s",
}: {
  people: Array<{ id: string; name?: string | null }>;
  max?: number;
  size?: keyof typeof SIZES;
}) {
  const shown = people.slice(0, max);
  return (
    <span className="flex" aria-label={`${people.length} members`}>
      {shown.map((p, i) => (
        <Avatar key={p.id} id={p.id} name={p.name} size={size} className={`shadow-[0_0_0_2.5px_var(--card)] ${i ? "-ml-2" : ""}`} />
      ))}
    </span>
  );
}
