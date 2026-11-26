import type { CharacterEntry, CharacterPage, CharacterVariant, ColorRegion, LineDetail } from './types';
import {
  bowPath,
  circlePath,
  cloudPath,
  ellipsePath,
  heartPath,
  moonPath,
  roundRectPath,
  wispPath,
} from './builder';
import { toNightmareShade } from './palette';

function soloBackdrop(isNM: boolean): ColorRegion[] {
  if (isNM) {
    return [
      { id: 'bg_wisp_l', label: 'Left Mist', path: wispPath(170, 320, 1), suggestedColor: '#944BF0', zIndex: 1, isSceneProp: true },
      { id: 'bg_wisp_r', label: 'Right Mist', path: wispPath(1030, 320, -1), suggestedColor: '#EF3E4A', zIndex: 1, isSceneProp: true },
      { id: 'bg_moon', label: 'Moon', path: moonPath(185, 140, 54), suggestedColor: '#FFD426', zIndex: 2, isSceneProp: true },
    ];
  }
  return [
    { id: 'bg_cloud_l', label: 'Left Cloud', path: cloudPath(185, 160, 0.8), suggestedColor: '#D8F2FF', zIndex: 1, isSceneProp: true },
    { id: 'bg_cloud_r', label: 'Right Cloud', path: cloudPath(1015, 165, 0.8), suggestedColor: '#D8F2FF', zIndex: 1, isSceneProp: true },
    { id: 'bg_floor', label: 'Stage Floor', path: 'M 40 855 Q 600 735 1160 855 L 1160 895 L 40 895 Z', suggestedColor: '#D4F5C4', zIndex: 1, isSceneProp: true },
  ];
}

function buildPrototype(variant: CharacterVariant): CharacterPage {
  const isNM = variant === 'nightmare';
  const metal = isNM ? '#6E758A' : '#9AA3B5';
  const jester1 = isNM ? '#B81F3B' : '#EF3E4A';
  const jester2 = isNM ? '#5D29B8' : '#2B7FFF';
  const core = '#EF3E4A';
  const claw = isNM ? '#504AE0' : '#7C879E';

  const regions: ColorRegion[] = [
    ...soloBackdrop(isNM),
    // 4 Mechanical Spider Legs
    { id: 'leg_l1', label: 'Upper Left Spider Leg', path: 'M 480 615 L 325 565 L 255 725 L 302 745 L 355 620 L 485 660 Z', suggestedColor: metal, zIndex: 5 },
    { id: 'leg_l2', label: 'Lower Left Spider Leg', path: 'M 495 665 L 375 685 L 335 835 L 385 845 L 418 730 L 510 705 Z', suggestedColor: claw, zIndex: 6 },
    { id: 'leg_r1', label: 'Upper Right Spider Leg', path: 'M 720 615 L 875 565 L 945 725 L 898 745 L 845 620 L 715 660 Z', suggestedColor: metal, zIndex: 5 },
    { id: 'leg_r2', label: 'Lower Right Spider Leg', path: 'M 705 665 L 825 685 L 865 835 L 815 845 L 782 730 L 690 705 Z', suggestedColor: claw, zIndex: 6 },
    // Robotic Pincer Arms
    { id: 'arm_l', label: 'Left Robot Claw', path: 'M 475 510 L 335 450 L 295 365 C 240 365 235 465 305 495 L 352 492 L 478 552 Z', suggestedColor: jester1, zIndex: 8 },
    { id: 'arm_r', label: 'Right Robot Claw', path: 'M 725 510 L 865 450 L 905 365 C 960 365 965 465 895 495 L 848 492 L 722 552 Z', suggestedColor: jester2, zIndex: 8 },
    // Mechanical Torso & Poppy Gel Core
    { id: 'torso', label: 'Mech Body', path: roundRectPath(480, 465, 240, 245, 58), suggestedColor: metal, zIndex: 10 },
    { id: 'core_ring', label: 'Core Ring', path: circlePath(600, 588, 62), suggestedColor: '#FFD426', zIndex: 12 },
    { id: 'poppy_core', label: 'Poppy Gel Core', path: circlePath(600, 588, 36), suggestedColor: core, zIndex: 13 },
    // Jester Hat Tails + Bells
    { id: 'jester_left', label: 'Left Jester Hat', path: 'M 550 225 C 455 105 325 145 315 245 C 375 210 435 235 485 280 Z', suggestedColor: jester1, zIndex: 14 },
    { id: 'jester_right', label: 'Right Jester Hat', path: 'M 650 225 C 745 105 875 145 885 245 C 825 210 765 235 715 280 Z', suggestedColor: jester2, zIndex: 14 },
    { id: 'jester_mid', label: 'Center Jester Hat', path: 'M 540 218 C 562 95 638 95 660 218 Z', suggestedColor: '#FFD426', zIndex: 15 },
    { id: 'bell_l', label: 'Left Bell', path: circlePath(312, 255, 26), suggestedColor: '#FFD426', zIndex: 16 },
    { id: 'bell_r', label: 'Right Bell', path: circlePath(888, 255, 26), suggestedColor: '#FFD426', zIndex: 16 },
    { id: 'bell_m', label: 'Top Bell', path: circlePath(600, 108, 26), suggestedColor: '#FF7A1A', zIndex: 16 },
    // Porcelain Jester Head
    { id: 'head', label: 'Jester Mask Head', path: ellipsePath(600, 338, 138, 134), suggestedColor: isNM ? '#E2DCF0' : '#FFFFFF', zIndex: 17 },
  ];

  const details: LineDetail[] = [
    // Eyes
    { path: circlePath(544, 312, 30), fill: '#1A1220' },
    { path: circlePath(656, 312, 30), fill: '#1A1220' },
    { path: circlePath(544, 312, isNM ? 14 : 11), fill: isNM ? '#EF3E4A' : '#5CE1FF' },
    { path: circlePath(656, 312, isNM ? 14 : 11), fill: isNM ? '#EF3E4A' : '#5CE1FF' },
    // Grin
    {
      path: 'M 505 385 Q 600 448 695 385 Q 600 412 505 385 Z',
      fill: '#1A1220',
      stroke: '#231B26',
      strokeWidth: 7,
    },
    // Porcelain crack lines & bolts
    { path: 'M 638 228 L 622 268 L 642 288', strokeWidth: 5, stroke: '#231B26' },
    { path: 'M 530 508 L 530 532 M 670 508 L 670 532', strokeWidth: 5, stroke: '#231B26' },
  ];

  if (isNM) {
    details.push(
      { path: 'M 516 392 L 542 422 L 568 398 L 600 432 L 632 398 L 658 422 L 684 392', strokeWidth: 5.5, stroke: '#FFFFFF' },
      { path: 'M 505 270 L 575 288 M 695 270 L 625 288', strokeWidth: 9, stroke: '#231B26' }
    );
  } else {
    details.push(
      { path: 'M 540 398 L 540 422 M 570 404 L 570 428 M 600 406 L 600 430 M 630 404 L 630 428 M 660 398 L 660 422', strokeWidth: 4.5, stroke: '#FFFFFF' }
    );
  }

  return {
    id: `prototype-${variant}`,
    baseId: 'prototype',
    name: isNM ? 'Nightmare Prototype' : 'The Prototype',
    category: 'playtime',
    variant,
    tabColor: '#FFD6BA',
    accentColor: '#EF3E4A',
    guideBackdrop: isNM ? '#EDE3FF' : '#FFFDF7',
    regions,
    details,
  };
}

function buildYarnaby(variant: CharacterVariant): CharacterPage {
  const isNM = variant === 'nightmare';
  const regions: ColorRegion[] = [
    ...soloBackdrop(isNM),
    // Fluffy yarn tail
    { id: 'tail', label: 'Yarn Tail', path: 'M 730 620 C 835 615 885 520 845 450 C 815 475 805 555 725 585 Z', suggestedColor: isNM ? '#7C3CE0' : '#FF7A1A', zIndex: 5 },
    { id: 'tail_tuft', label: 'Tail Yarn Puff', path: circlePath(855, 445, 45), suggestedColor: '#FFD426', zIndex: 6 },
    // Body & Paws
    { id: 'body', label: 'Lion Body', path: roundRectPath(455, 505, 290, 240, 95), suggestedColor: isNM ? '#D96414' : '#FF922B', zIndex: 8 },
    { id: 'paw_fl', label: 'Front Left Paw', path: ellipsePath(505, 765, 65, 48), suggestedColor: '#FFD426', zIndex: 10 },
    { id: 'paw_fr', label: 'Front Right Paw', path: ellipsePath(695, 765, 65, 48), suggestedColor: '#FFD426', zIndex: 10 },
    // Iconic Rainbow Yarn Mane petals around head!
    { id: 'mane_top', label: 'Top Rainbow Yarn', path: ellipsePath(600, 150, 118, 72), suggestedColor: '#EF3E4A', zIndex: 11 },
    { id: 'mane_tl', label: 'Upper Left Yarn', path: ellipsePath(440, 210, 95, 78), suggestedColor: '#FF7A1A', zIndex: 11 },
    { id: 'mane_tr', label: 'Upper Right Yarn', path: ellipsePath(760, 210, 95, 78), suggestedColor: '#FFD426', zIndex: 11 },
    { id: 'mane_ml', label: 'Mid Left Yarn', path: ellipsePath(395, 340, 92, 82), suggestedColor: '#2CC352', zIndex: 11 },
    { id: 'mane_mr', label: 'Mid Right Yarn', path: ellipsePath(805, 340, 92, 82), suggestedColor: '#1EC8D8', zIndex: 11 },
    { id: 'mane_bl', label: 'Lower Left Yarn', path: ellipsePath(455, 455, 96, 72), suggestedColor: '#2B7FFF', zIndex: 11 },
    { id: 'mane_br', label: 'Lower Right Yarn', path: ellipsePath(745, 455, 96, 72), suggestedColor: '#944BF0', zIndex: 11 },
    // Lion Face
    { id: 'face', label: 'Yarnaby Face', path: circlePath(600, 325, 146), suggestedColor: isNM ? '#E8A83A' : '#FFD426', zIndex: 15 },
    { id: 'snout', label: 'Snout', path: ellipsePath(600, 376, 86, 58), suggestedColor: '#FFF0B8', zIndex: 16 },
  ];

  const details: LineDetail[] = [
    { path: circlePath(544, 286, 26), fill: '#1A1220' },
    { path: circlePath(656, 286, 26), fill: '#1A1220' },
    { path: circlePath(548, 282, isNM ? 12 : 9), fill: isNM ? '#FF5CF4' : '#FFFFFF' },
    { path: circlePath(652, 282, isNM ? 12 : 9), fill: isNM ? '#FF5CF4' : '#FFFFFF' },
    { path: 'M 578 345 Q 600 328 622 345 Q 600 368 578 345 Z', fill: '#231B26' },
  ];

  if (isNM) {
    // Classic Yarnaby split-face zig-zag monster grin!
    details.push(
      { path: 'M 600 185 L 600 465', strokeWidth: 7, stroke: '#231B26', dash: [14, 10] },
      { path: 'M 498 372 Q 600 448 702 372 L 675 426 L 642 396 L 600 434 L 558 396 L 525 426 Z', fill: '#1A1220', stroke: '#231B26', strokeWidth: 6 },
      { path: 'M 510 245 L 572 262 M 690 245 L 628 262', strokeWidth: 8, stroke: '#231B26' }
    );
  } else {
    details.push({
      path: 'M 538 386 Q 600 434 662 386',
      strokeWidth: 8,
      stroke: '#231B26',
    });
  }

  return {
    id: `yarnaby-${variant}`,
    baseId: 'yarnaby',
    name: isNM ? 'Nightmare Yarnaby' : 'Yarnaby',
    category: 'playtime',
    variant,
    tabColor: '#FFC6E0',
    accentColor: '#FF7A1A',
    guideBackdrop: isNM ? '#EDE3FF' : '#FFFDF7',
    regions,
    details,
  };
}

function buildDoey(variant: CharacterVariant): CharacterPage {
  const isNM = variant === 'nightmare';
  const mainClay = isNM ? '#1E64C7' : '#3EB4FF';
  const regions: ColorRegion[] = [
    ...soloBackdrop(isNM),
    // Stretching dough arms
    { id: 'arm_l', label: 'Left Dough Arm', path: 'M 442 505 C 330 485 268 538 292 595 C 318 642 395 608 452 572 Z', suggestedColor: '#FFD426', zIndex: 8 },
    { id: 'arm_r', label: 'Right Dough Arm', path: 'M 758 505 C 870 485 932 538 908 595 C 882 642 805 608 748 572 Z', suggestedColor: '#FF7A1A', zIndex: 8 },
    // Rounded dough torso & legs
    { id: 'body', label: 'Dough Body', path: 'M 445 450 C 405 565 415 745 505 785 L 555 785 L 575 725 L 625 725 L 645 785 L 695 785 C 785 745 795 565 755 450 Z', suggestedColor: mainClay, zIndex: 9 },
    // Colorful clay swirls / buttons
    { id: 'swirl_1', label: 'Red Clay Swirl', path: circlePath(600, 548, 34), suggestedColor: '#EF3E4A', zIndex: 11 },
    { id: 'swirl_2', label: 'Yellow Clay Swirl', path: circlePath(600, 636, 34), suggestedColor: '#FFD426', zIndex: 11 },
    // Big round dough head
    { id: 'head', label: 'Dough Head', path: circlePath(600, 330, 148), suggestedColor: mainClay, zIndex: 14 },
    // Iconic tiny bowler hat!
    { id: 'hat_brim', label: 'Hat Brim', path: ellipsePath(635, 192, 92, 26), suggestedColor: '#2B2330', zIndex: 16 },
    { id: 'hat_top', label: 'Bowler Hat', path: 'M 575 192 C 572 108 698 108 695 192 Z', suggestedColor: '#2B2330', zIndex: 17 },
    { id: 'hat_band', label: 'Hat Band', path: roundRectPath(578, 165, 114, 22, 8), suggestedColor: '#EF3E4A', zIndex: 18 },
  ];

  const details: LineDetail[] = [
    { path: circlePath(544, 305, 24), fill: '#1A1220' },
    { path: circlePath(656, 305, 24), fill: '#1A1220' },
    { path: circlePath(548, 300, isNM ? 11 : 9), fill: isNM ? '#FFD426' : '#FFFFFF' },
    { path: circlePath(652, 300, isNM ? 11 : 9), fill: isNM ? '#FFD426' : '#FFFFFF' },
  ];

  if (isNM) {
    details.push(
      { path: 'M 498 366 Q 600 456 702 366 Q 600 402 498 366 Z', fill: '#1A1220', stroke: '#231B26', strokeWidth: 7 },
      { path: 'M 516 376 L 542 414 L 570 388 L 600 422 L 630 388 L 658 414 L 684 376', strokeWidth: 5, stroke: '#FFFFFF' },
      { path: 'M 505 268 L 572 284 M 695 268 L 628 284', strokeWidth: 8, stroke: '#231B26' }
    );
  } else {
    details.push(
      { path: 'M 518 368 Q 600 442 682 368 Q 600 392 518 368 Z', fill: '#1A1220', stroke: '#231B26', strokeWidth: 6 },
      { path: 'M 562 412 Q 600 394 638 412', strokeWidth: 5, stroke: '#FF6B9C' }
    );
  }

  return {
    id: `doey-${variant}`,
    baseId: 'doey',
    name: isNM ? 'Nightmare Doey' : 'Doey the Doughman',
    category: 'playtime',
    variant,
    tabColor: '#B8ECFA',
    accentColor: '#2B7FFF',
    guideBackdrop: isNM ? '#EDE3FF' : '#FFFDF7',
    regions,
    details,
  };
}

function buildPianosaurus(variant: CharacterVariant): CharacterPage {
  const isNM = variant === 'nightmare';
  const green = isNM ? '#267838' : '#3CD15C';
  const belly = isNM ? '#D8A21A' : '#FFE46B';
  const regions: ColorRegion[] = [
    ...soloBackdrop(isNM),
    // Dorsal spikes
    { id: 'spike_1', label: 'Top Spike', path: 'M 595 162 L 638 95 L 675 168 Z', suggestedColor: '#EF3E4A', zIndex: 6 },
    { id: 'spike_2', label: 'Back Spike', path: 'M 685 280 L 758 235 L 740 335 Z', suggestedColor: '#FFD426', zIndex: 6 },
    { id: 'spike_3', label: 'Tail Spike', path: 'M 755 480 L 828 445 L 802 535 Z', suggestedColor: '#2B7FFF', zIndex: 6 },
    // Tail
    { id: 'tail', label: 'Dino Tail', path: 'M 712 630 C 835 660 935 610 945 520 C 892 558 835 580 715 575 Z', suggestedColor: green, zIndex: 7 },
    // Body + Belly
    { id: 'body', label: 'Dino Body', path: 'M 472 440 C 445 555 455 715 545 758 L 705 758 C 765 715 765 535 712 430 Z', suggestedColor: green, zIndex: 9 },
    { id: 'belly', label: 'Dino Belly', path: ellipsePath(575, 608, 86, 114), suggestedColor: belly, zIndex: 10 },
    // Legs + Little Dino Arms
    { id: 'leg_l', label: 'Left Dino Foot', path: ellipsePath(535, 768, 68, 48), suggestedColor: green, zIndex: 11 },
    { id: 'leg_r', label: 'Right Dino Foot', path: ellipsePath(692, 768, 68, 48), suggestedColor: green, zIndex: 11 },
    { id: 'arm_l', label: 'Little Dino Arm', path: 'M 485 525 C 420 520 392 556 420 584 C 446 594 478 575 492 560 Z', suggestedColor: green, zIndex: 12 },
    // Big Cartoon Dino Head + Piano-Key Jaw!
    { id: 'head', label: 'Dino Head', path: 'M 332 308 C 325 182 465 135 628 158 C 728 172 768 265 735 372 C 708 442 582 470 432 452 C 352 442 335 375 332 308 Z', suggestedColor: green, zIndex: 14 },
    { id: 'piano_jaw', label: 'Piano Keys Smile', path: roundRectPath(358, 326, 268, 92, 26), suggestedColor: '#FFFFFF', zIndex: 16 },
  ];

  const details: LineDetail[] = [
    // White & Black Piano Keys!
    { path: 'M 402 328 L 402 416 M 446 328 L 446 416 M 490 328 L 490 416 M 534 328 L 534 416 M 578 328 L 578 416', strokeWidth: 5, stroke: '#231B26' },
    { path: roundRectPath(390, 328, 24, 50, 5), fill: '#1A1220' },
    { path: roundRectPath(434, 328, 24, 50, 5), fill: '#1A1220' },
    { path: roundRectPath(522, 328, 24, 50, 5), fill: '#1A1220' },
    { path: roundRectPath(566, 328, 24, 50, 5), fill: '#1A1220' },
    // Expressive Dino Eye
    { path: circlePath(560, 240, 36), fill: '#1A1220' },
    { path: circlePath(556, 234, isNM ? 16 : 13), fill: isNM ? '#EF3E4A' : '#FFFFFF' },
  ];

  if (isNM) {
    details.push(
      { path: 'M 512 195 L 605 215', strokeWidth: 9, stroke: '#231B26' },
      { path: 'M 366 414 L 390 392 L 418 416 L 452 392 L 486 416 L 520 392 L 554 416 L 588 392 L 616 414', strokeWidth: 5, stroke: '#EF3E4A' }
    );
  }

  return {
    id: `pianosaurus-${variant}`,
    baseId: 'pianosaurus',
    name: isNM ? 'Nightmare Pianosaurus' : 'Pianosaurus',
    category: 'playtime',
    variant,
    tabColor: '#C9F2B8',
    accentColor: '#2CC352',
    guideBackdrop: isNM ? '#EDE3FF' : '#FFFDF7',
    regions,
    details,
  };
}

function buildLilyLovebraids(variant: CharacterVariant): CharacterPage {
  const isNM = variant === 'nightmare';
  const hair = isNM ? '#7C29B8' : '#FF79B8';
  const dress = isNM ? '#4B36A8' : '#7B6BFF';
  const bow = isNM ? '#EF3E4A' : '#FFD426';

  const regions: ColorRegion[] = [
    ...soloBackdrop(isNM),
    // Iconic Giant Twin Braids (3 chunky puffs per side!)
    { id: 'braid_l1', label: 'Left Braid Top', path: circlePath(385, 365, 58), suggestedColor: hair, zIndex: 7 },
    { id: 'braid_l2', label: 'Left Braid Mid', path: circlePath(358, 475, 56), suggestedColor: hair, zIndex: 8 },
    { id: 'braid_l3', label: 'Left Braid End', path: circlePath(345, 582, 52), suggestedColor: hair, zIndex: 9 },
    { id: 'braid_r1', label: 'Right Braid Top', path: circlePath(815, 365, 58), suggestedColor: hair, zIndex: 7 },
    { id: 'braid_r2', label: 'Right Braid Mid', path: circlePath(842, 475, 56), suggestedColor: hair, zIndex: 8 },
    { id: 'braid_r3', label: 'Right Braid End', path: circlePath(855, 582, 52), suggestedColor: hair, zIndex: 9 },
    // Hair Bows!
    { id: 'bow_tl', label: 'Left Top Bow', path: bowPath(420, 232, 54), suggestedColor: bow, zIndex: 18 },
    { id: 'bow_tr', label: 'Right Top Bow', path: bowPath(780, 232, 54), suggestedColor: bow, zIndex: 18 },
    { id: 'bow_bl', label: 'Left Braid Bow', path: bowPath(345, 645, 42), suggestedColor: bow, zIndex: 12 },
    { id: 'bow_br', label: 'Right Braid Bow', path: bowPath(855, 645, 42), suggestedColor: bow, zIndex: 12 },
    // Dress & Arms & Shoes
    { id: 'dress', label: 'Doll Dress', path: 'M 518 475 L 682 475 L 758 725 Q 600 765 442 725 Z', suggestedColor: dress, zIndex: 10 },
    { id: 'collar', label: 'Dress Collar', path: 'M 520 475 Q 600 545 680 475 Q 600 495 520 475 Z', suggestedColor: '#FFFFFF', zIndex: 11 },
    { id: 'shoe_l', label: 'Left Shoe', path: ellipsePath(532, 775, 48, 34), suggestedColor: bow, zIndex: 9 },
    { id: 'shoe_r', label: 'Right Shoe', path: ellipsePath(668, 775, 48, 34), suggestedColor: bow, zIndex: 9 },
    // Head + Bangs
    { id: 'head', label: 'Doll Face', path: circlePath(600, 330, 148), suggestedColor: '#FFE0C8', zIndex: 14 },
    { id: 'bangs', label: 'Hair Bangs', path: 'M 455 318 C 460 198 532 175 600 175 C 668 175 740 198 745 318 Q 685 268 600 284 Q 515 268 455 318 Z', suggestedColor: hair, zIndex: 16 },
  ];

  const details: LineDetail[] = [
    { path: circlePath(544, 342, 26), fill: '#1A1220' },
    { path: circlePath(656, 342, 26), fill: '#1A1220' },
    { path: circlePath(550, 336, isNM ? 12 : 9), fill: isNM ? '#FF5CF4' : '#FFFFFF' },
    { path: circlePath(650, 336, isNM ? 12 : 9), fill: isNM ? '#FF5CF4' : '#FFFFFF' },
    { path: circlePath(502, 378, 16), fill: '#FF9CC2' },
    { path: circlePath(698, 378, 16), fill: '#FF9CC2' },
  ];

  if (isNM) {
    details.push(
      { path: 'M 528 398 Q 600 462 672 398 Q 600 422 528 398 Z', fill: '#1A1220', stroke: '#231B26', strokeWidth: 6 },
      { path: 'M 542 406 L 564 432 L 586 412 L 614 432 L 636 412 L 658 406', strokeWidth: 4.5, stroke: '#FFFFFF' },
      { path: 'M 510 308 L 575 322 M 690 308 L 625 322', strokeWidth: 7.5, stroke: '#231B26' }
    );
  } else {
    details.push({ path: 'M 555 404 Q 600 442 645 404', strokeWidth: 7, stroke: '#231B26' });
  }

  return {
    id: `lily-lovebraids-${variant}`,
    baseId: 'lily-lovebraids',
    name: isNM ? 'Nightmare Lily' : 'Lily Lovebraids',
    category: 'playtime',
    variant,
    tabColor: '#DFC4FF',
    accentColor: '#944BF0',
    guideBackdrop: isNM ? '#EDE3FF' : '#FFFDF7',
    regions,
    details,
  };
}

function buildWuggy(
  baseId: 'huggy-wuggy' | 'kissy-missy',
  name: string,
  furColor: string,
  bowColor: string,
  tabColor: string,
  isKissy: boolean,
  variant: CharacterVariant
): CharacterPage {
  const isNM = variant === 'nightmare';
  const fur = isNM ? toNightmareShade(furColor) : furColor;
  const mittens = '#FFD426';

  const regions: ColorRegion[] = [
    ...soloBackdrop(isNM),
    // Long waving arms & mittens
    { id: 'arm_l', label: 'Left Arm', path: 'M 495 510 C 370 475 290 390 275 315 L 335 305 C 350 375 415 435 505 462 Z', suggestedColor: fur, zIndex: 8 },
    { id: 'arm_r', label: 'Right Arm', path: 'M 705 510 C 830 475 910 390 925 315 L 865 305 C 850 375 785 435 695 462 Z', suggestedColor: fur, zIndex: 8 },
    { id: 'hand_l', label: 'Left Hand', path: circlePath(298, 290, 52), suggestedColor: mittens, zIndex: 10 },
    { id: 'hand_r', label: 'Right Hand', path: circlePath(902, 290, 52), suggestedColor: mittens, zIndex: 10 },
    // Fuzzy torso + legs + yellow feet
    { id: 'body', label: 'Fuzzy Body', path: 'M 495 450 L 705 450 L 732 745 L 632 745 L 615 650 L 585 650 L 568 745 L 468 745 Z', suggestedColor: fur, zIndex: 9 },
    { id: 'foot_l', label: 'Left Foot', path: ellipsePath(512, 775, 68, 44), suggestedColor: mittens, zIndex: 11 },
    { id: 'foot_r', label: 'Right Foot', path: ellipsePath(688, 775, 68, 44), suggestedColor: mittens, zIndex: 11 },
    // Iconic rounded-triangle furry Wuggy Head!
    {
      id: 'head',
      label: 'Fuzzy Head',
      path: 'M 405 220 C 392 125 505 128 600 172 C 695 128 808 125 795 220 C 788 335 712 455 600 455 C 488 455 412 335 405 220 Z',
      suggestedColor: fur,
      zIndex: 14,
    },
    // Big smiling lips
    {
      id: 'lips',
      label: 'Big Smile Lips',
      path: 'M 458 318 C 525 365 675 365 742 318 C 735 412 672 442 600 442 C 528 442 465 412 458 318 Z',
      suggestedColor: '#EF3E4A',
      zIndex: 16,
    },
    // Neck Bow-Tie
    { id: 'bowtie', label: 'Neck Bow', path: bowPath(600, 488, 72), suggestedColor: bowColor, zIndex: 17 },
  ];

  if (isKissy) {
    regions.push({ id: 'head_bow', label: 'Head Bow', path: bowPath(462, 165, 58), suggestedColor: bowColor, zIndex: 18 });
  }

  const details: LineDetail[] = [
    // Inner mouth
    { path: 'M 484 342 Q 600 385 716 342 C 708 408 656 422 600 422 C 544 422 492 408 484 342 Z', fill: '#1A1220' },
    // Eyes
    { path: circlePath(536, 255, 32), fill: '#FFFFFF', stroke: '#231B26', strokeWidth: 6 },
    { path: circlePath(664, 255, 32), fill: '#FFFFFF', stroke: '#231B26', strokeWidth: 6 },
    { path: circlePath(536, 255, 17), fill: isNM ? '#EF3E4A' : '#1A1220' },
    { path: circlePath(664, 255, 17), fill: isNM ? '#EF3E4A' : '#1A1220' },
    { path: circlePath(542, 249, 6), fill: '#FFFFFF' },
    { path: circlePath(670, 249, 6), fill: '#FFFFFF' },
  ];

  if (isKissy) {
    details.push(
      { path: 'M 505 232 L 490 218 M 522 222 L 516 205 M 695 232 L 710 218 M 678 222 L 684 205', strokeWidth: 5, stroke: '#231B26' }
    );
  }

  if (isNM) {
    details.push(
      { path: 'M 498 352 L 522 392 L 548 362 L 574 398 L 600 366 L 626 398 L 652 362 L 678 392 L 702 352', strokeWidth: 5.5, stroke: '#FFFFFF' },
      { path: 'M 498 212 L 568 230 M 702 212 L 632 230', strokeWidth: 8.5, stroke: '#231B26' }
    );
  }

  return {
    id: `${baseId}-${variant}`,
    baseId,
    name: isNM ? `Nightmare ${name}` : name,
    category: 'playtime',
    variant,
    tabColor,
    accentColor: furColor,
    guideBackdrop: isNM ? '#EDE3FF' : '#FFFDF7',
    regions,
    details,
  };
}

function buildMommyLongLegs(variant: CharacterVariant): CharacterPage {
  const isNM = variant === 'nightmare';
  const pink = isNM ? '#C93A7D' : '#FF79B8';
  const hair = isNM ? '#9E1F63' : '#FF4D9E';
  const regions: ColorRegion[] = [
    ...soloBackdrop(isNM),
    // Stretchy looping spider-doll arms & legs
    { id: 'arm_l', label: 'Left Stretchy Arm', path: 'M 518 475 C 335 425 255 565 268 725 L 318 725 C 312 600 368 488 525 518 Z', suggestedColor: pink, zIndex: 7 },
    { id: 'arm_r', label: 'Right Stretchy Arm', path: 'M 682 475 C 865 425 945 565 932 725 L 882 725 C 888 600 832 488 675 518 Z', suggestedColor: pink, zIndex: 7 },
    { id: 'leg_l', label: 'Left Long Leg', path: 'M 538 665 C 445 705 405 785 408 852 L 458 852 C 458 798 488 742 562 708 Z', suggestedColor: pink, zIndex: 8 },
    { id: 'leg_r', label: 'Right Long Leg', path: 'M 662 665 C 755 705 795 785 792 852 L 742 852 C 742 798 712 742 638 708 Z', suggestedColor: pink, zIndex: 8 },
    // Heart-shaped torso + round skirt waist
    { id: 'torso', label: 'Heart Torso', path: heartPath(600, 505, 86), suggestedColor: '#FF4D9E', zIndex: 10 },
    { id: 'hips', label: 'Spider Skirt', path: circlePath(600, 675, 92), suggestedColor: pink, zIndex: 11 },
    // Iconic curly hair bun + ponytail + teal hair tie
    { id: 'hair_curl', label: 'Curly Ponytail', path: 'M 548 188 C 512 72 688 58 712 162 C 728 212 675 235 645 202 C 632 162 595 162 582 198 Z', suggestedColor: hair, zIndex: 12 },
    { id: 'hair_tie', label: 'Hair Tie', path: roundRectPath(554, 174, 92, 30, 14), suggestedColor: '#1EC8D8', zIndex: 13 },
    // Smiling Doll Head
    { id: 'head', label: 'Mommy Face', path: circlePath(600, 316, 128), suggestedColor: pink, zIndex: 15 },
  ];

  const details: LineDetail[] = [
    { path: circlePath(550, 296, 28), fill: '#FFFFFF', stroke: '#231B26', strokeWidth: 6 },
    { path: circlePath(650, 296, 28), fill: '#FFFFFF', stroke: '#231B26', strokeWidth: 6 },
    { path: circlePath(550, 296, 15), fill: isNM ? '#2CC352' : '#2CC352' },
    { path: circlePath(650, 296, 15), fill: isNM ? '#2CC352' : '#2CC352' },
    { path: circlePath(550, 296, 8), fill: '#1A1220' },
    { path: circlePath(650, 296, 8), fill: '#1A1220' },
    { path: 'M 520 272 L 504 256 M 542 264 L 538 244 M 680 272 L 696 256 M 658 264 L 662 244', strokeWidth: 5, stroke: '#231B26' },
  ];

  if (isNM) {
    details.push(
      { path: 'M 518 358 Q 600 436 682 358 Q 600 385 518 358 Z', fill: '#1A1220', stroke: '#231B26', strokeWidth: 6 },
      { path: 'M 534 366 L 558 402 L 584 374 L 616 402 L 642 374 L 666 366', strokeWidth: 4.5, stroke: '#FFFFFF' },
      { path: 'M 512 256 L 578 272 M 688 256 L 622 272', strokeWidth: 8, stroke: '#231B26' }
    );
  } else {
    details.push({ path: 'M 535 362 Q 600 418 665 362', strokeWidth: 8, stroke: '#EF3E4A' });
  }

  return {
    id: `mommy-long-legs-${variant}`,
    baseId: 'mommy-long-legs',
    name: isNM ? 'Nightmare Mommy' : 'Mommy Long Legs',
    category: 'playtime',
    variant,
    tabColor: '#FFC2D6',
    accentColor: '#FF4D9E',
    guideBackdrop: isNM ? '#EDE3FF' : '#FFFDF7',
    regions,
    details,
  };
}

export const PLAYTIME_CAST: CharacterEntry[] = [
  {
    baseId: 'prototype',
    name: 'The Prototype',
    category: 'playtime',
    tabColor: '#FFD6BA',
    accentColor: '#EF3E4A',
    build: buildPrototype,
  },
  {
    baseId: 'yarnaby',
    name: 'Yarnaby',
    category: 'playtime',
    tabColor: '#FFC6E0',
    accentColor: '#FF7A1A',
    build: buildYarnaby,
  },
  {
    baseId: 'doey',
    name: 'Doey the Doughman',
    category: 'playtime',
    tabColor: '#B8ECFA',
    accentColor: '#2B7FFF',
    build: buildDoey,
  },
  {
    baseId: 'pianosaurus',
    name: 'Pianosaurus',
    category: 'playtime',
    tabColor: '#C9F2B8',
    accentColor: '#2CC352',
    build: buildPianosaurus,
  },
  {
    baseId: 'lily-lovebraids',
    name: 'Lily Lovebraids',
    category: 'playtime',
    tabColor: '#DFC4FF',
    accentColor: '#944BF0',
    build: buildLilyLovebraids,
  },
  {
    baseId: 'huggy-wuggy',
    name: 'Huggy Wuggy',
    category: 'playtime',
    tabColor: '#B8DBFF',
    accentColor: '#2B7FFF',
    build: (v) => buildWuggy('huggy-wuggy', 'Huggy Wuggy', '#2B7FFF', '#1EC8D8', '#B8DBFF', false, v),
  },
  {
    baseId: 'kissy-missy',
    name: 'Kissy Missy',
    category: 'playtime',
    tabColor: '#FFC4E4',
    accentColor: '#FF5EB2',
    build: (v) => buildWuggy('kissy-missy', 'Kissy Missy', '#FF66B8', '#2B7FFF', '#FFC4E4', true, v),
  },
  {
    baseId: 'mommy-long-legs',
    name: 'Mommy Long Legs',
    category: 'playtime',
    tabColor: '#FFC2D6',
    accentColor: '#FF4D9E',
    build: buildMommyLongLegs,
  },
];
