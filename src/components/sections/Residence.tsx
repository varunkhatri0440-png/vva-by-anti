/** A perspective study drawn in three independent construction levels.
 * x runs along the long elevation, z along the return, y is the level. */
type Point = [number, number, number];
const ink = "var(--color-forest)";
const brass = "var(--color-gold)";
const paper = "var(--paper)";
const shade = "var(--shade)";
const sand = "var(--color-beige)";
const deep = "var(--deep)";
function project([x, y, z]: Point) {
  const a = x / 1440,
    b = z / 880,
    k = 1 + a + b;
  return [
    Math.round(((451 - 1250 * a + 1670 * b) / k) * 10) / 10,
    Math.round((364 + (y - 364) / k) * 10) / 10,
  ].join(",");
}
const line = (...pts: Point[]) => "M" + pts.map(project).join("L");
const repeat = (count: number, fn: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => fn(i)).join("");
function solid(
  x: number,
  z: number,
  w: number,
  d: number,
  top: number,
  bottom: number,
  front = paper,
  side = shade,
  cap = paper,
) {
  const underside = bottom < 364 && bottom - top <= 32;
  const level = underside ? bottom : top;
  return (
    <>
      <path
        fill={underside ? sand : cap}
        d={
          line(
            [x, level, z],
            [x + w, level, z],
            [x + w, level, z + d],
            [x, level, z + d],
          ) + "Z"
        }
      />
      <path
        fill={front}
        d={line([x, top, z], [x + w, top, z], [x + w, bottom, z], [x, bottom, z]) + "Z"}
      />
      <path
        fill={side}
        d={line([x, top, z], [x, top, z + d], [x, bottom, z + d], [x, bottom, z]) + "Z"}
      />
    </>
  );
}
function screen(
  x: number,
  z: number,
  w: number,
  d: number,
  top: number,
  bottom: number,
  spacing: number,
) {
  return (
    <>
      {solid(x, z, w, d, top, bottom, sand, deep)}
      <path
        strokeWidth="1.4"
        d={repeat(Math.floor(w / spacing), (i) =>
          line([x + i * spacing, top, z], [x + i * spacing, bottom, z]),
        )}
      />
      <path
        stroke={sand}
        strokeWidth=".9"
        d={repeat(Math.floor(d / spacing), (i) =>
          line([x, top, z + i * spacing], [x, bottom, z + i * spacing]),
        )}
      />
    </>
  );
}
function glazing(
  x: number,
  z: number,
  w: number,
  d: number,
  top: number,
  bottom: number,
  n: number,
  m: number,
) {
  return (
    <>
      {solid(x, z, w, d, top, bottom, shade, "var(--glass)")}
      <path
        fill={deep}
        opacity=".32"
        stroke="none"
        d={
          line(
            [x, top, z],
            [x + w, top, z],
            [x + w, top + 47, z],
            [x + 75, top + 47, z],
            [x, bottom, z],
            [x, bottom, z + 30],
            [x, top + 31, z + 77],
            [x, top + 31, z + d],
            [x, top, z + d],
          ) + "Z"
        }
      />
      <path
        stroke={paper}
        strokeWidth="1.5"
        opacity=".5"
        d={repeat(16, (i) =>
          line([x + 17 + i * 6, top + 70, z], [x + 44 + i * 6, top + 36, z]),
        )}
      />
      <path
        strokeWidth="2.5"
        d={
          repeat(n + 1, (i) =>
            line([x + (i * w) / n, top, z], [x + (i * w) / n, bottom, z]),
          ) +
          repeat(m + 1, (i) =>
            line([x, top, z + (i * d) / m], [x, bottom, z + (i * d) / m]),
          )
        }
      />
      <path
        strokeWidth=".7"
        d={
          line([x + w, top + 20, z], [x, top + 20, z], [x, top + 20, z + d]) +
          line([x + w, bottom - 6, z], [x, bottom - 6, z], [x, bottom - 6, z + d])
        }
      />
    </>
  );
}
function railing(x: number, z: number, w: number, d: number, y: number) {
  return (
    <>
      <path
        fill={paper}
        fillOpacity=".34"
        d={
          line(
            [x + w, y, z],
            [x + w, y - 45, z],
            [x, y - 45, z],
            [x, y - 45, z + d],
            [x, y, z + d],
            [x, y, z],
          ) + "Z"
        }
      />
      <path
        strokeWidth=".65"
        d={
          repeat(8, (i) => line([x + (w * i) / 8, y, z], [x + (w * i) / 8, y - 45, z])) +
          repeat(4, (i) => line([x, y, z + (d * i) / 4], [x, y - 45, z + (d * i) / 4]))
        }
      />
      <path
        strokeWidth="1.7"
        d={line([x + w, y - 45, z], [x, y - 45, z], [x, y - 45, z + d])}
      />
    </>
  );
}

export function Residence() {
  return (
    <svg
      className="residence"
      viewBox="0 0 860 620"
      fill="none"
      stroke={ink}
      strokeWidth="1.15"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g stroke={brass}>
        <circle cx="587" cy="187" r="127" fill={brass} fillOpacity=".13" stroke="none" />
        <circle cx="587" cy="187" r="139" strokeWidth=".65" opacity=".76" />
        <path
          opacity=".7"
          strokeWidth=".8"
          d="M28 364H858M93 149H800M587 21V545M47 486H803M451 45V587M80 107V526M777 90V510"
          strokeDasharray="8 4 2 4"
        />
        <path d="M72 149h16m-8-8v16M439 486h24m-12-12v24M579 60h16m-8-8v16M769 364h16m-8-8v16M443 149h16m-8-8v16M579 486h16m-8-8v16" />
      </g>
      <g strokeWidth=".72" opacity=".54">
        <path
          d={
            repeat(11, (i) => line([-70, 496, -78 + i * 37], [480, 496, -78 + i * 37])) +
            repeat(15, (i) => line([-86 + i * 40, 496, -83], [-86 + i * 40, 496, 330]))
          }
        />
        <path d="M18 380H852M49 384h786M29 390h831M77 396h751" stroke={brass} />
      </g>
      <g data-level="base">
        {solid(-34, -23, 455, 291, 465, 489, sand, shade)}
        <path
          fill={deep}
          fillOpacity=".17"
          stroke="none"
          d={
            line(
              [-31, 464, 0],
              [104, 464, 249],
              [287, 464, 43],
              [321, 464, -23],
              [74, 464, -23],
            ) + "Z"
          }
        />
        {screen(356, 4, 58, 174, 313, 463, 5)}
        {glazing(67, 36, 303, 183, 308, 464, 8, 5)}
        {solid(228, 5, 65, 30, 308, 465, sand, shade)}
        <path
          strokeWidth=".58"
          d={repeat(6, (i) =>
            line([293, 323 + i * 25, 5], [228, 323 + i * 25, 5], [228, 323 + i * 25, 35]),
          )}
        />
        {screen(172, 10, 51, 27, 308, 465, 4)}
        {solid(301, 4, 40, 27, 316, 462, deep, ink)}
        <path stroke={brass} strokeWidth="2" d={line([307, 376, 4], [307, 425, 4])} />
        {screen(14, 163, 52, 75, 308, 465, 5)}
        {solid(9, 3, 9, 10, 312, 465, ink, ink)}
        {solid(-18, 80, 7, 7, 317, 465, ink, ink)}
        {solid(-18, 124, 7, 7, 317, 465, ink, ink)}
        {Array.from({ length: 5 }, (_, i) => (
          <g key={i}>
            {solid(204, -85 + i * 14, 165, 16, 489 - i * 6, 495 - i * 6, paper, shade)}
          </g>
        ))}
        {solid(-30, -12, 117, 14, 444, 466, sand, shade)}
        <path
          strokeWidth=".9"
          d={repeat(48, (i) =>
            line(
              [-28 + i * 2.35, 444, -4],
              [-34 + i * 2.35, 441 - ((i * 37) % 21), -4],
              [-26 + i * 2.35, 444, -4],
            ),
          )}
        />
      </g>
      <g data-level="storey">
        {solid(-29, -22, 463, 290, 289, 315, paper, sand)}
        <path d={line([434, 310, -22], [-29, 310, -22], [-29, 310, 268])} />
        {solid(352, 14, 65, 196, 158, 286, sand, shade)}
        {glazing(48, 27, 303, 187, 150, 288, 8, 5)}
        {screen(239, 8, 125, 33, 152, 289, 5)}
        {solid(214, 5, 21, 21, 151, 289, paper, shade)}
        {solid(3, 6, 9, 9, 151, 289, ink, deep)}
        {screen(11, 128, 45, 95, 152, 289, 5)}
        {railing(-21, -16, 247, 142, 288)}
        {solid(370, -4, 47, 18, 250, 289, sand, shade)}
      </g>
      <g data-level="roof">
        {solid(224, 55, 164, 139, 41, 128, sand, shade)}
        {screen(232, 46, 146, 9, 59, 129, 6)}
        {solid(212, 38, 190, 160, 41, 58, paper, sand)}
        {solid(-14, -18, 437, 261, 124, 155, paper, sand)}
        <path
          strokeWidth="3.5"
          d={line([416, 155, -17], [-14, 155, -17], [-14, 155, 237])}
        />
        <path
          strokeWidth=".85"
          d={line([423, 130, -18], [-14, 130, -18], [-14, 130, 243])}
        />
      </g>
      <g stroke={brass} strokeWidth=".94">
        <path d="M66 547H793M80 535v24M451 535v24M777 535v24M75 552l10-10M446 552l10-10M772 552l10-10" />
        <path
          d={repeat(70, (i) => "M" + (80 + i * 10) + " 547v" + (i % 5 === 0 ? 6 : 3))}
        />
      </g>
    </svg>
  );
}
