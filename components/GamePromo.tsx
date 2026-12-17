// components/GamePromo.tsx
// Our own game, Indies at War, shown to the UWO Database's visitors: a card on the home page and a small link in the
// navbar. No pop-ups (the site promises a pop-up free experience). The links carry UTM tags, so indiesatwar.com's
// analytics show the visits that came from here.
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const GAME_URL = "https://www.indiesatwar.com/";          // the www address is the site's own (the bare one redirects)
const link = (where: string) =>
  `${GAME_URL}?utm_source=uwodb&utm_medium=referral&utm_campaign=game_promo&utm_content=${where}`;
const THUMB = "/images/indiesatwar-beta.jpg";
const ALT = "Indies at War: a pirate colony, a coastal fort and ships trading broadsides";

/** The home page's card, in the Misc column. */
export function GamePromoCard() {
  return (
    <Link
      href={link("home_card")}
      className="group block rounded-xl border border-amber-700/50 bg-slate-900/60 hover:bg-slate-900/80 transition shadow-sm overflow-hidden text-left"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image src={THUMB} alt={ALT} fill sizes="(min-width: 1024px) 340px, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        <span className="absolute top-2 left-2 text-[11px] font-semibold px-2 py-0.5 rounded-full text-amber-100 bg-black/55 border border-amber-500/40">
          Beta · Free to play
        </span>
      </div>
      <div className="px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium text-slate-100">Play Indies at War</span>
          <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-amber-400 transition" />
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Our own age-of-sail game, free in your browser: found a colony in the 18th-century West Indies, trade, and sail
          for your nation. No account needed to try it.
        </p>
      </div>
    </Link>
  );
}

/** The navbar's small link (a thumbnail; its name too on wider screens). */
export function GamePromoNav() {
  return (
    <a
      href={link("navbar")}
      className="group flex items-center gap-2 rounded-full border border-amber-700/60 bg-zinc-900/80 hover:bg-zinc-800 pl-1 pr-1 sm:pr-3 py-1 transition"
      title="Play Indies at War, our free age-of-sail browser game"
      aria-label="Play Indies at War, our free age-of-sail browser game"
    >
      <span className="relative block w-10 h-6 sm:w-12 sm:h-7 rounded-full overflow-hidden">
        <Image src={THUMB} alt="" fill sizes="48px" className="object-cover" />
      </span>
      <span className="hidden sm:inline text-[12px] text-amber-100 whitespace-nowrap">Play our game</span>
    </a>
  );
}
