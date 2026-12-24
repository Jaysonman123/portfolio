import { useEffect, useId, useRef } from "react";
import "./Cat.css";

/*
 * One cat, many poses. Every pose reuses <Head />, so the markings
 * (black ears, white blaze, black patch under the nose) always match.
 */

const HEAD =
  "M100 44C118 43 134 46 147 56C166 70 175 90 174 110C174 119 179 125 186 129C178 132 171 133 167 137C168 143 172 147 175 151C165 151 156 151 149 153C136 162 118 167 100 167C82 167 64 162 51 153C44 151 35 151 25 151C28 147 32 143 33 137C29 133 22 132 14 129C21 125 26 119 26 110C25 90 34 70 53 56C66 46 82 43 100 44Z";

function Ear() {
  return (
    <g className="cat-ear">
      <path className="cat-black cat-line" d="M30 92C24 62 26 34 35 14C37 9 43 8 47 12C62 24 76 36 88 50Z" />
      <path className="cat-white" d="M42 66C38 50 39 38 44 26C54 34 62 42 69 50C58 53 49 58 42 66Z" />
      <path className="cat-stroke-black" d="M47 58L46 42M54 53L51 41" />
    </g>
  );
}

function Eye({ x }) {
  return (
    <g transform={`translate(${x} 98)`}>
      <g className="cat-eye">
        <ellipse className="cat-iris" rx="15.5" ry="17" />
        <g className="cat-pupil">
          <ellipse className="cat-black" rx="8.5" ry="12.5" />
          <circle className="cat-white" cx="3" cy="-5" r="3.4" />
          <circle className="cat-white" cx="-3" cy="5" r="1.6" />
        </g>
      </g>
    </g>
  );
}

function Head({ asleep = false }) {
  const clip = `cat-head-${useId().replace(/\W/g, "")}`;
  return (
    <g className="cat-head">
      <clipPath id={clip}>
        <path d={HEAD} />
      </clipPath>
      <Ear />
      <g transform="translate(200 0) scale(-1 1)">
        <Ear />
      </g>
      <path className="cat-white" d={HEAD} />
      <g clipPath={`url(#${clip})`}>
        <path className="cat-black" d="M10 20H95C96 50 93 68 86 82C80 104 60 116 44 112C32 110 22 116 8 122Z" />
        <path className="cat-black" d="M190 20H106C107 48 111 62 121 74C136 86 162 86 192 100Z" />
      </g>
      <path className="cat-line cat-no-fill" d={HEAD} />

      {asleep ? (
        <>
          <path className="cat-lid cat-lid-on-black" d="M52 98C58 106 72 106 79 98" />
          <path className="cat-lid" d="M121 98C128 106 142 106 148 98" />
        </>
      ) : (
        <>
          <Eye x={66} />
          <Eye x={134} />
        </>
      )}

      {/* The signature marking: black patch from under the nose to the chin */}
      <path
        className="cat-black cat-nose-patch"
        d="M100 125C109 124 119 128 124 135C127 141 120 147 113 148C110 156 106 160 100 160C94 160 90 156 87 148C80 147 73 141 76 135C81 128 91 124 100 125Z"
      />
      <path className="cat-mouth" d="M100 128V136M100 136C97 143 90 143 86 138M100 136C103 143 110 143 114 138" />
      <path className="cat-nose" d="M91 115C96 112 104 112 109 115C109 121 104 125 100 125C96 125 91 121 91 115Z" />
      <path
        className="cat-whisker"
        d="M66 131L34 126M66 137L36 141M134 131L166 126M134 137L164 141"
      />
      <g className="cat-black">
        <circle cx="70" cy="131" r="1.6" />
        <circle cx="70" cy="138" r="1.6" />
        <circle cx="130" cy="131" r="1.6" />
        <circle cx="130" cy="138" r="1.6" />
      </g>
    </g>
  );
}

export function CatHead({ className = "", ...props }) {
  return (
    <svg className={`cat ${className}`} viewBox="4 0 192 172" aria-hidden="true" {...props}>
      <Head />
    </svg>
  );
}

/** Sitting cat with a wagging tail. `track` makes the pupils follow the pointer. */
export function SittingCat({ className = "", track = false }) {
  const ref = useRef(null);
  const clip = `cat-body-${useId().replace(/\W/g, "")}`;

  useEffect(() => {
    if (!track || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const look = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = ref.current?.getBoundingClientRect();
        if (!box) return;
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height * 0.28);
        const reach = Math.max(Math.hypot(dx, dy), 160);
        ref.current.style.setProperty("--look-x", `${(dx / reach) * 5}px`);
        ref.current.style.setProperty("--look-y", `${(dy / reach) * 4}px`);
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
    };
  }, [track]);

  const body =
    "M150 140C192 142 214 186 224 238C234 292 228 330 204 340H96C72 330 66 292 76 238C86 186 108 142 150 140Z";
  return (
    <svg ref={ref} className={`cat ${className}`} viewBox="40 0 270 350" aria-hidden="true">
      <g className="cat-tail">
        <path
          className="cat-black cat-line"
          d="M200 338C246 346 284 322 294 282L302 276L295 268C296 246 288 226 272 216L272 206L261 211C244 210 236 222 242 236L236 243L245 248C254 270 244 298 204 304Z"
        />
        <path
          className="cat-white"
          d="M291 262L282 256L278 265L268 257L262 264L254 254L246 246L238 243L243 236C238 223 246 213 261 213L270 209L271 217C284 226 291 242 291 262Z"
        />
      </g>
      <clipPath id={clip}>
        <path d={body} />
      </clipPath>
      <path className="cat-white" d={body} />
      <g clipPath={`url(#${clip})`} className="cat-black">
        <path d="M60 150H122C126 176 112 190 112 214C112 240 100 262 60 262Z" />
        <path d="M240 150H176C174 180 192 196 188 226C186 262 204 300 250 306Z" />
      </g>
      <path className="cat-line cat-no-fill" d={body} />
      <path className="cat-crease" d="M88 332C78 304 84 282 104 274M212 332C222 304 216 282 196 274" />
      <path className="cat-white cat-line" d="M116 236C114 270 114 296 114 318C102 322 98 340 112 341H140C148 341 149 330 146 322C148 296 150 270 149 250" />
      <path className="cat-white cat-line" d="M184 236C186 270 186 296 186 318C198 322 202 340 188 341H160C152 341 151 330 154 322C152 296 150 270 151 250" />
      <path className="cat-crease" d="M118 340V332M128 340V332M172 340V332M182 340V332" />
      <path className="cat-white" d="M128 164L118 184L132 178L136 196L147 182L158 198L163 178L180 184L172 164Z" />
      <g transform="translate(50 0)">
        <Head />
      </g>
    </svg>
  );
}

export function WalkingCat({ className = "" }) {
  const clip = `cat-walk-${useId().replace(/\W/g, "")}`;
  const body =
    "M50 88C54 62 92 60 130 62C170 60 206 66 210 92C212 118 190 130 160 130H92C62 130 46 114 50 88Z";
  return (
    <svg className={`cat cat-walking ${className}`} viewBox="0 0 280 174" aria-hidden="true">
      <g className="cat-tail">
        <path className="cat-black cat-line" d="M66 100C32 94 12 66 18 36L12 30L20 26C24 12 42 14 44 30L49 36L43 42C42 58 54 68 78 72Z" />
        <path className="cat-white" d="M20 42L15 31L22 27C26 16 40 17 42 31L46 36L41 41L34 36L28 44Z" />
      </g>
      <g className="cat-far-legs">
        <rect className="cat-leg a" x="80" y="108" width="17" height="60" rx="8" />
        <rect className="cat-leg b" x="184" y="108" width="17" height="60" rx="8" />
      </g>
      <clipPath id={clip}>
        <path d={body} />
      </clipPath>
      <path className="cat-white" d={body} />
      <g clipPath={`url(#${clip})`} className="cat-black">
        <path d="M40 50H112C120 74 104 98 84 96C66 96 60 112 40 108Z" />
        <path d="M134 50H176C178 76 164 88 150 82C138 78 132 66 134 50Z" />
      </g>
      <path className="cat-line cat-no-fill" d={body} />
      <rect className="cat-leg b" x="60" y="110" width="18" height="60" rx="8" />
      <rect className="cat-leg a" x="162" y="110" width="18" height="60" rx="8" />
      <g transform="translate(152 2) scale(.64)">
        <Head />
      </g>
    </svg>
  );
}

export function SleepingCat({ className = "" }) {
  const clip = `cat-sleep-${useId().replace(/\W/g, "")}`;
  const body = "M44 152C22 110 64 56 150 52C232 50 300 84 304 128C306 146 298 154 282 154H60C52 154 48 156 44 152Z";
  return (
    <svg className={`cat ${className}`} viewBox="0 0 316 160" aria-hidden="true">
      <g className="cat-breathe">
        <clipPath id={clip}>
          <path d={body} />
        </clipPath>
        <path className="cat-white" d={body} />
        <g clipPath={`url(#${clip})`} className="cat-black">
          <path d="M150 40H250C252 84 226 104 200 92C176 82 156 74 150 40Z" />
          <path d="M320 84C286 88 268 112 276 160H320Z" />
        </g>
        <path className="cat-line cat-no-fill" d={body} />
      </g>
      <path className="cat-black cat-line" d="M290 128C294 148 270 156 244 155H170C154 155 152 136 168 134L176 128L184 133H240C256 133 264 128 268 120Z" />
      <path className="cat-white" d="M198 136L190 144L198 152H171C158 152 157 138 169 137L176 131L183 136Z" />
      <g transform="translate(14 34) scale(.74)">
        <Head asleep />
      </g>
      <g className="cat-zzz">
        <text x="138" y="40">z</text>
        <text x="154" y="26">z</text>
        <text x="172" y="14">z</text>
      </g>
    </svg>
  );
}

/** Head and paws only: place it on the top edge of a section or card. */
export function PeekingCat({ className = "" }) {
  return (
    <svg className={`cat cat-peek ${className}`} viewBox="0 0 200 174" aria-hidden="true">
      <g className="cat-peek-head">
        <Head />
      </g>
      <g className="cat-white cat-line">
        <path d="M30 178V160C30 146 64 146 64 160V178" />
        <path d="M136 178V160C136 146 170 146 170 160V178" />
      </g>
      <path className="cat-crease" d="M42 176V165M53 176V165M147 176V165M158 176V165" />
    </svg>
  );
}

export function Paw({ className = "", ...props }) {
  return (
    <svg className={`paw ${className}`} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" {...props}>
      <ellipse cx="19" cy="46" rx="10" ry="14" transform="rotate(-24 19 46)" />
      <ellipse cx="38" cy="25" rx="11" ry="16" transform="rotate(-8 38 25)" />
      <ellipse cx="62" cy="25" rx="11" ry="16" transform="rotate(8 62 25)" />
      <ellipse cx="81" cy="46" rx="10" ry="14" transform="rotate(24 81 46)" />
      <path d="M50 47C64 47 78 64 78 77C78 88 68 91 60 88C53 86 47 86 40 88C32 91 22 88 22 77C22 64 36 47 50 47Z" />
    </svg>
  );
}
