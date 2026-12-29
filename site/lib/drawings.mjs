/**
 * Line drawings for the "stages" showcase: the same house as a floor plan, then as a structure
 * going up. Every stroke has pathLength=1 so motion.js can draw it as the visitor scrolls.
 */
const p = (d, c = '') => `<path pathLength="1" d="${d}"${c ? ` class="${c}"` : ''}/>`;
const rect = (x, y, w, h, c) => p(`M${x} ${y}h${w}v${h}h${-w}z`, c);
const text = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;

export function planDrawing() {
  const stairs = Array.from({ length: 9 }, (_, i) => p(`M${560 + i * 16} 262v78`, 'thin')).join('');
  const cols = [[170, 130], [432, 130], [712, 130], [930, 130], [170, 350], [432, 350], [712, 350], [930, 350], [170, 570], [432, 570], [712, 570], [930, 570]]
    .map(([x, y]) => `<rect class="col" x="${x - 9}" y="${y - 9}" width="18" height="18"/>`).join('');
  return `<svg class="drawing" viewBox="60 40 1010 640" role="img" aria-label="Line drawing of a house floor plan">
<g class="lines">
${rect(161, 121, 778, 458, 'wall')}${rect(177, 137, 746, 426)}
${p('M432 137v120M432 312v251', 'wall')}${p('M177 350h170M400 350h32', 'wall')}
${p('M712 137v64M712 256v94M712 410v153', 'wall')}${p('M432 350h84M700 350h12M712 350h211', 'wall')}
${p('M432 257a55 55 0 0 0 55 55h-55')}${p('M347 350a53 53 0 0 1 53 53v-53')}${p('M712 201a55 55 0 0 0 -55 55h55')}${p('M712 410a-60 -60 0 0 0 -60 -60h60')}
${p('M556 262h148v78h-148z', 'thin')}${stairs}${p('M566 301h124l-9 -6m9 6l-9 6', 'thin')}
${p('M230 121v16M360 121v16M500 121v16M640 121v16M770 121v16M880 121v16', 'thin')}
${p('M940 400h70v150h-70', 'thin')}${p('M530 580v50h110v-50', 'thin')}
${rect(205, 165, 120, 92, 'thin')}${p('M205 190h120', 'thin')}${rect(205, 440, 132, 96, 'thin')}${p('M205 466h132', 'thin')}
${p('M485 535h150M485 535v-60h26M635 535v-60h-26', 'thin')}${p('M740 165h160v34h-126v90h-34z', 'thin')}
${rect(762, 420, 120, 96, 'thin')}${p('M762 446h120', 'thin')}
${p('M161 88h778M161 80v16M432 80v16M712 80v16M939 80v16', 'dim')}${p('M120 121v458M112 121h16M112 350h16M112 579h16', 'dim')}
</g>${cols}
<g class="labels">${text(290, 305, 'Bedroom')}${text(270, 415, 'Bedroom')}${text(574, 215, 'Family')}${text(562, 430, 'Living')}${text(818, 325, 'Kitchen')}${text(800, 395, 'Bedroom')}${text(975, 480, 'Terrace')}</g>
<g class="north" transform="translate(1000 170)"><circle r="30" fill="none"/><path d="M0 -44L9 0H-9z"/><path class="open" d="M0 44L9 0H-9z"/><text y="-54" text-anchor="middle">N</text></g></svg>`;
}

export function frameDrawing() {
  const fins = Array.from({ length: 11 }, (_, i) => p(`M${694 + i * 15} 222v106`, 'thin')).join('');
  const poles = [150, 222, 294].map((x) => p(`M${x} 610V${118 + (x - 150) / 6}`, 'pole')).join('') + [540, 440, 340, 240, 160].map((y) => p(`M132 ${y}h186`, 'pole')).join('') + p('M150 540L294 440M294 340L150 440M150 340L294 240', 'pole');
  const rail = (x, y, w) => p(`M${x} ${y}h${w}M${x} ${y + 12}h${w}M${x} ${y + 24}h${w}`, 'thin') + p(`M${x} ${y}v42M${x + w} ${y}v42`, 'thin');
  return `<svg class="drawing" viewBox="60 40 1010 640" role="img" aria-label="Line drawing of a house under construction, with scaffolding on one side">
<g class="lines">
${p('M70 610h990', 'wall')}
${p('M330 610V198M880 610V198', 'wall')}${p('M330 198h550', 'wall')}${p('M306 470h598v16H306z', 'wall')}${p('M306 334h598v14H306z', 'wall')}${p('M306 198h598v14H306z', 'wall')}
${p('M330 198v-26h550v26')}${rect(700, 96, 132, 76)}${p('M690 96h152v-10h-152z')}
${rect(742, 122, 40, 50, 'thin')}${p('M400 172v-22h76v22M408 150v-34q30 -14 60 0v34M408 128h60', 'thin')}
${p('M470 486v124M610 486v124M745 486v124', 'wall')}${p('M330 610l0 0M486 486v124M626 486v124', 'thin')}
${rect(360, 236, 130, 98)}${p('M425 236v98M360 262h130', 'thin')}${rect(530, 226, 130, 108)}${p('M595 226v108', 'thin')}${fins}${rect(684, 218, 172, 112)}
${rect(360, 372, 200, 98)}${p('M426 372v98M494 372v98M360 398h200', 'thin')}${rect(600, 362, 110, 108)}${p('M655 362v108', 'thin')}${rect(748, 372, 100, 98)}${p('M798 372v98', 'thin')}
${rail(306, 428, 268)}${rail(512, 292, 160)}
${p('M640 610v-92h92v92M686 518v92', 'thin')}
${p('M900 610v-56h136v56M920 554v56M944 554v56M968 554v56M992 554v56M1016 554v56', 'thin')}
${poles}
${p('M940 610V210M940 224h96M940 250l70 -26M1010 224v70', 'pole')}
${p('M940 198v0M330 648h550M330 640v16M610 640v16M880 640v16', 'dim')}
${p('M345 172V120M357 172V112M369 172V120M560 172V118M572 172V110M584 172V118M860 172V122M872 172V116', 'rebar')}
</g></svg>`;
}
