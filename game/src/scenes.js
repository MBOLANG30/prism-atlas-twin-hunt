// scenes.js — the atlas index: six worlds in rising difficulty, each with
// its planted differences. Coordinates are normalised to the panel
// (x, y in 0..1); r is the generous click radius in panel pixels, wider
// for creatures that swim or flutter so a fair click always lands.

import { paintObservatory, paintGreenhouse, paintAviary } from "./worlds-sky.js";
import { paintReef, paintOasis, paintWayang } from "./worlds-earth.js";

export const PANEL_W = 612;
export const PANEL_H = 492;

export const SCENES = [
  {
    id: "observatory",
    title: "Alpine Observatory",
    subtitle: "Aurora over the astronomer's hill",
    paint: paintObservatory,
    parSeconds: 150,
    differences: [
      { id: "comet", x: 0.245, y: 0.150, r: 40, label: "The comet has vanished" },
      { id: "moon", x: 0.837, y: 0.154, r: 40, label: "Crescent moon turned full and golden" },
      { id: "flag", x: 0.405, y: 0.455, r: 34, label: "The observatory flag changed colour" },
      { id: "dome-slit", x: 0.428, y: 0.585, r: 38, label: "The dome slit glows teal instead of amber" },
      { id: "obs-window", x: 0.320, y: 0.703, r: 32, label: "A round window went dark" },
      { id: "bulb", x: 0.601, y: 0.720, r: 32, label: "The middle festoon bulb turned white" },
      { id: "owl", x: 0.150, y: 0.744, r: 36, label: "The owl flew away" },
      { id: "scarf", x: 0.258, y: 0.831, r: 36, label: "The snowman's scarf changed colour" },
      { id: "path-lantern", x: 0.438, y: 0.894, r: 34, label: "A path lantern is missing" },
    ],
  },
  {
    id: "reef",
    title: "Coral Reef Laboratory",
    subtitle: "A glass lab on the living reef",
    paint: paintReef,
    parSeconds: 165,
    differences: [
      { id: "turtle", x: 0.245, y: 0.341, r: 62, label: "The turtle's shell spots turned golden" },
      { id: "jellyfish", x: 0.837, y: 0.211, r: 42, label: "The violet jellyfish drifted away" },
      { id: "scientist-hair", x: 0.503, y: 0.622, r: 34, label: "The scientist dyed her hair pink" },
      { id: "microscope", x: 0.477, y: 0.748, r: 38, label: "Microscope swapped for a telescope" },
      { id: "coral", x: 0.121, y: 0.750, r: 46, label: "The staghorn coral turned violet" },
      { id: "seahorse", x: 0.830, y: 0.724, r: 38, label: "The seahorse turned around" },
      { id: "clownfish", x: 0.739, y: 0.817, r: 40, label: "The clownfish lost a stripe" },
      { id: "chest", x: 0.157, y: 0.878, r: 42, label: "The treasure chest stands open" },
      { id: "starfish", x: 0.915, y: 0.939, r: 34, label: "The starfish changed colour" },
    ],
  },
  {
    id: "oasis",
    title: "Desert Oasis Caravan",
    subtitle: "Tea, dates and a resting camel at dusk",
    paint: paintOasis,
    parSeconds: 150,
    differences: [
      { id: "bird", x: 0.392, y: 0.285, r: 36, label: "One bird left the flock" },
      { id: "sun-shades", x: 0.739, y: 0.398, r: 48, label: "The sun put on sunglasses" },
      { id: "dates", x: 0.196, y: 0.711, r: 34, label: "The date cluster turned violet" },
      { id: "tent", x: 0.137, y: 0.732, r: 48, label: "The tent stripes changed colour" },
      { id: "goat-bell", x: 0.343, y: 0.846, r: 34, label: "The goat kid lost its bell" },
      { id: "camel-blanket", x: 0.830, y: 0.803, r: 46, label: "The camel's blanket changed colour" },
      { id: "jar", x: 0.258, y: 0.874, r: 34, label: "The big jar's pattern changed colour" },
      { id: "carpet", x: 0.389, y: 0.939, r: 42, label: "The carpet diamonds changed colour" },
    ],
  },
  {
    id: "greenhouse",
    title: "Orbital Greenhouse",
    subtitle: "A garden dome above the Earth",
    paint: paintGreenhouse,
    parSeconds: 190,
    differences: [
      { id: "planet-ring", x: 0.157, y: 0.187, r: 52, label: "The ringed planet lost its ring" },
      { id: "station-flag", x: 0.500, y: 0.325, r: 34, label: "The station flag changed colour" },
      { id: "butterfly", x: 0.575, y: 0.341, r: 54, label: "The dome butterfly is gone" },
      { id: "fruit", x: 0.500, y: 0.427, r: 52, label: "The tree fruit turned violet" },
      { id: "solar", x: 0.198, y: 0.508, r: 42, label: "One solar panel turned amber" },
      { id: "bloom", x: 0.676, y: 0.512, r: 42, label: "The giant bloom changed colour" },
      { id: "tomato", x: 0.350, y: 0.553, r: 36, label: "A tomato is missing from the vine" },
      { id: "sprout", x: 0.562, y: 0.634, r: 34, label: "A sprout became a mushroom" },
      { id: "satellite", x: 0.150, y: 0.630, r: 42, label: "The satellite dish flipped side" },
      { id: "watering-can", x: 0.768, y: 0.772, r: 40, label: "The watering can changed colour" },
    ],
  },
  {
    id: "wayang",
    title: "Wayang Carnival Theatre",
    subtitle: "Shadow puppets, gamelan and garlands",
    paint: paintWayang,
    parSeconds: 190,
    differences: [
      { id: "lantern", x: 0.500, y: 0.122, r: 38, label: "The middle lantern changed colour" },
      { id: "garland", x: 0.327, y: 0.256, r: 36, label: "A garland flower is missing" },
      { id: "hero-jewel", x: 0.320, y: 0.447, r: 40, label: "The hero puppet's jewel changed colour" },
      { id: "screen-bird", x: 0.556, y: 0.610, r: 38, label: "The screen bird changed colour" },
      { id: "curtain", x: 0.069, y: 0.614, r: 38, label: "The curtain tie changed colour" },
      { id: "gong", x: 0.108, y: 0.724, r: 46, label: "The big gong's boss changed colour" },
      { id: "feather-fan", x: 0.157, y: 0.874, r: 42, label: "The feather fan's eyes changed colour" },
      { id: "drum", x: 0.500, y: 0.931, r: 44, label: "The drum pattern changed colour" },
      { id: "mask", x: 0.843, y: 0.939, r: 40, label: "The mask turned grumpy and pink" },
    ],
  },
  {
    id: "aviary",
    title: "Clockwork Aviary",
    subtitle: "Brass gears and a peacock finale",
    paint: paintAviary,
    parSeconds: 200,
    differences: [
      { id: "bell", x: 0.500, y: 0.106, r: 36, label: "The middle bell became a star" },
      { id: "gear", x: 0.500, y: 0.240, r: 46, label: "The centre gear turned copper" },
      { id: "parrot-crest", x: 0.180, y: 0.386, r: 40, label: "The parrot's crest changed colour" },
      { id: "cage-door", x: 0.828, y: 0.461, r: 42, label: "The cage door stands open" },
      { id: "peacock-eyes", x: 0.500, y: 0.500, r: 52, label: "The peacock's tail eyes changed colour" },
      { id: "birdhouse-roof", x: 0.868, y: 0.772, r: 42, label: "The birdhouse roof changed colour" },
      { id: "windup-key", x: 0.098, y: 0.825, r: 40, label: "The automaton bird lost its wind-up key" },
      { id: "eggs", x: 0.379, y: 0.890, r: 42, label: "An egg hatched" },
      { id: "seed-bowl", x: 0.660, y: 0.919, r: 40, label: "The seed bowl changed colour" },
    ],
  },
];

export function totalDifferences() {
  return SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
}
