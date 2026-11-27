/** Purely decorative grading/contour lines from the approved V4 visual concept. */
export function ContourLines({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 700 620" fill="none">
      <g stroke="#929b98" strokeWidth="1.1" opacity=".7">
        <path d="M-90 70C70-20 145 38 265 83s191-76 323-53 150 93 245 13" />
        <path d="M-105 113C55 23 157 73 260 125s192-69 318-39 159 95 255 10" />
        <path d="M-108 160C47 71 155 113 262 167s188-70 314-31 167 93 257 8" />
        <path d="M-104 206C59 116 150 157 267 211s195-65 310-30 166 98 259 18" />
        <path d="M-101 247C66 160 169 201 275 250s196-60 314-22 149 100 253 19" />
        <path d="M-111 291C60 204 171 247 281 294s192-58 304-16 157 96 249 10" />
        <path d="M-105 340C66 243 171 289 282 341s192-60 317-12 155 105 249 13" />
        <path d="M-105 389C62 294 180 344 290 387s192-51 309-5 150 100 249 24" />
        <path d="M-105 437C72 337 171 391 298 438s185-51 309-9 144 107 239 26" />
        <path d="M-105 488C68 389 184 439 302 480s190-47 309-8 146 112 236 37" />
        <path d="M-110 534C64 432 191 476 312 524s180-45 313-9 136 106 229 29" />
      </g>
      <path d="M-40 565C124 421 253 503 343 384s176-185 338-282" stroke="#c46b38" strokeWidth="3.2" strokeDasharray="9 10" />
      <circle cx="343" cy="384" r="8" fill="#c46b38" />
    </svg>
  );
}
