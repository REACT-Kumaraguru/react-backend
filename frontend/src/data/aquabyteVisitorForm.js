/**
 * Copy and options for the Aquabyte booth visitor form (/aquabyte-connect).
 * Option strings must match backend/src/visitorRoutes.js.
 */

export const EVENT_NAME = 'Prototypes for Humanity';

export const ABOUT = {
  eyebrow: `Visiting us at ${EVENT_NAME}`,
  title: 'Aquabyte',
  lead:
    'An autonomous robot that looks after fish and shrimp ponds, so farmers don’t have to do it by hand from a boat.',
  body:
    'Aquabyte is a small surface vehicle that drives itself across a pond along a planned GPS route. ' +
    'It carries a feed hopper and spreads feed on a schedule, while sensors on board stream water temperature, ' +
    'dissolved oxygen and pH. A farmer can set feeding routes, see readings and track the robot from one dashboard.',
  features: [
    { icon: 'route', title: 'Drives itself', text: 'Follows a planned GPS route across the pond, with manual control when needed.' },
    { icon: 'feed', title: 'Feeds on schedule', text: 'Spreads the right amount of feed at set times and logs every kilogram.' },
    { icon: 'water', title: 'Reads the water', text: 'Live water temperature, dissolved oxygen and pH while it moves.' },
  ],
};

export const CONNECT_OPTIONS = ['Yes, please reach out', 'Maybe later, keep me posted', 'No, just visiting'];

export const INTEREST_OPTIONS = [
  'Pilot on a farm',
  'Partnership or collaboration',
  'Investment or funding',
  'Research',
  'Media or press',
  'Just curious',
];

export const CONSENT_TEXT =
  'I agree that the Aquabyte team may store these details and contact me about Aquabyte.';
