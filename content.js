export const sources = {
  hand: ['CDC', 'About handwashing', 'https://www.cdc.gov/clean-hands/about/'],
  hair: ['American Academy of Dermatology', 'Tips for healthy hair', 'https://www.aad.org/public/everyday-care/hair-scalp-care/hair/healthy-hair-tips'],
  face: ['American Academy of Dermatology', 'Face washing 101', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101'],
  ear: ['World Health Organization', 'Ear care', 'https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-ear-care/'],
  earwax: ['NHS', 'Earwax build-up', 'https://www.nhs.uk/conditions/earwax-build-up/'],
  teeth: ['American Dental Association', 'Brushing your teeth', 'https://www.mouthhealthy.org/all-topics-a-z/brushing-your-teeth'],
  oral: ['NHS', 'How to keep your teeth clean', 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/'],
  skin: ['American Academy of Dermatology', 'Tips for dry skin', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
  nails: ['CDC', 'Nail hygiene', 'https://www.cdc.gov/hygiene/about/nail-hygiene.html'],
  intimate: ['Devon Sexual Health (NHS)', 'Genital hygiene', 'https://www.devonsexualhealth.nhs.uk/your-sexual-health/genital-hygiene/'],
  foreskin: ['NHS', 'Foreskin care', 'https://www.nhs.uk/conditions/phimosis/'],
  period: ['CDC', 'Menstrual hygiene', 'https://www.cdc.gov/hygiene/about/menstrual-hygiene.html'],
  feet: ['Guy’s and St Thomas’ NHS Foundation Trust', 'Caring for your feet and toenails', 'https://www.guysandstthomas.nhs.uk/health-information/caring-your-feet-and-toenails'],
  athlete: ['NHS', 'Athlete’s foot prevention', 'https://www.nhs.uk/conditions/athletes-foot/'],
  makeup: ['American Academy of Dermatology', 'How to remove makeup', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/how-to-remove-makeup'],
  breast: ['NHS University Hospitals of Liverpool Group', 'Washing and drying under the breasts', 'https://www.uhliverpool.nhs.uk/patients-and-visitors/patient-leaflets/under-breast-soreness-intertrigo-pif-9143-v1pdf'],
  beard: ['American Academy of Dermatology', 'Tips for a healthy beard', 'https://www.aad.org/public/everyday-care/skin-care-secrets/face/healthy-beard'],
  shaving: ['American Academy of Dermatology', 'How to shave', 'https://www.aad.org/public/everyday-care/skin-care-basics/hair/how-to-shave'],
  workout: ['American Academy of Dermatology', 'Skin hygiene during workouts', 'https://www.aad.org/public/diseases/acne/causes/workouts'],
};

export const areas = {
  hair: {
    label: 'Hair & scalp', icon: 'hair', map: ['left upper', 8.8],
    timing: 'When oily or dirty',
    intro: 'Choose a wash schedule that suits your scalp and hair texture. Oily scalps often need more frequent washing than dry or textured hair.',
    steps: [
      'Wet your hair and gently massage shampoo into your scalp with your fingertips.',
      'Rinse thoroughly, letting the shampoo run through the lengths as you rinse.',
      'Use conditioner after shampooing. Focus on the ends for fine hair, or the lengths for dry or curly hair.',
    ],
    note: 'Absorb excess water with a towel or soft T-shirt. Rough rubbing can damage wet hair.',
    refs: ['hair'], keywords: 'shampoo conditioner flakes hairwash',
  },
  ears: {
    label: 'Ears', icon: 'ear', map: ['right upper', 11],
    timing: 'As needed',
    intro: 'Earwax helps protect the ear canal and usually moves out on its own.',
    steps: [
      'Wipe the visible outer ear gently with a soft cloth.',
      'Keep cotton buds and fingers out of the ear canal. They can push wax further in.',
    ],
    note: 'For a blocked ear, pain or a change in hearing, ask a health professional for advice.',
    refs: ['ear', 'earwax'], keywords: 'earwax ear canal cotton buds',
  },
  face: {
    label: 'Face', icon: 'face', map: ['left upper', 21.3],
    timing: 'Up to twice daily',
    intro: 'Wash gently in the morning and evening, and after heavy sweating.',
    steps: [
      'Wet your face with lukewarm water.',
      'Apply a gentle, non-abrasive cleanser with your fingertips, without scrubbing.',
      'Rinse and pat dry with a soft towel. Apply moisturizer if your skin feels dry.',
    ],
    note: 'Scrubbing or vigorous rubbing can irritate your skin.',
    refs: ['face'], keywords: 'facewash face washing skincare cleanser moisturizer sweat',
  },
  teeth: {
    label: 'Teeth & mouth', icon: 'tooth', map: ['right upper', 24.4],
    timing: 'Twice daily',
    intro: 'Brush just before bed and at one other time during the day. Clean between your teeth once a day.',
    steps: [
      'Use a soft-bristled toothbrush and fluoride toothpaste.',
      'Brush gently for about two minutes, covering the outer, inner and chewing surfaces.',
      'Spit out excess toothpaste after brushing. Skip rinsing with water so fluoride stays on your teeth longer.',
    ],
    note: 'Floss or use an interdental brush to reach the spaces between your teeth where brushing misses.',
    refs: ['teeth', 'oral'], keywords: 'oral brushing toothbrush floss gums dental fluoride',
  },
  skin: {
    label: 'Skin & bathing', icon: 'shower', map: ['left', 35.1],
    timing: 'When bathing',
    intro: 'Warm water and a gentle cleanser are enough for everyday bathing.',
    steps: [
      'Use warm water and a small amount of gentle cleanser on areas such as your underarms and visibly dirty skin.',
      'Rinse off cleanser and pat your skin dry with a clean towel.',
      'If your skin tends to get dry, apply moisturizer while your skin is still slightly damp.',
    ],
    note: 'For dry skin, aim for a warm shower or bath of about five to ten minutes.',
    refs: ['skin'], keywords: 'bodywash body wash bath shower armpits underarms dry skin moisturizer',
  },
  intimate: {
    label: 'Intimate care', icon: 'drop', map: ['left', 49.3],
    timing: 'Daily',
  },
  hands: {
    label: 'Hands', icon: 'hand', map: ['right', 57.4],
    timing: 'At key times',
    intro: 'Wash before eating or preparing food, after using the toilet, and after coughing, sneezing or blowing your nose.',
    steps: [
      'Wet your hands under clean running water and apply soap.',
      'Lather your palms, the backs of your hands, between fingers and under nails.',
      'Scrub for at least 20 seconds, then rinse and dry completely.',
    ],
    note: 'If soap and water are unavailable, use a sanitizer with at least 60% alcohol.',
    refs: ['hand'], keywords: 'handwashing hand washing soap sanitizer infection fingers',
  },
  nails: {
    label: 'Nails', icon: 'nail', map: ['left', 68],
    timing: 'During handwashing',
    intro: 'Keep nails short and clean. Dirt and germs can collect underneath them.',
    steps: [
      'Clean underneath your nails with soap and water when you wash your hands.',
      'Trim them regularly and clean your nail clippers before using them.',
      'Leave your cuticles in place. They help protect the skin around the nail.',
    ],
    note: 'Use clean clippers to trim a hangnail instead of biting or tearing it off.',
    refs: ['nails'], keywords: 'fingernails nail clippers trimming cuticles hangnail manicure',
  },
  feet: {
    label: 'Feet', icon: 'foot', map: ['right lower', 89.4],
    timing: 'Daily',
    intro: 'Wash your feet every day and keep the spaces between your toes dry.',
    steps: [
      'Wash your feet with warm water and soap.',
      'Dry with a clean towel, taking extra care between your toes.',
      'Put on clean socks and let damp shoes dry before wearing them again.',
    ],
    note: 'Wear sandals or flip-flops in communal showers and changing rooms.',
    refs: ['feet', 'athlete'], keywords: 'toes socks shoes sandals athletes foot',
  },
};

export const routines = {
  morning: {
    label: 'Morning', icon: 'sun', description: 'Start with the basics before heading out.',
    tasks: [
      ['brush', 'Brush with fluoride toothpaste for two minutes.', 'teeth'],
      ['face', 'Gently wash your face.', 'face'],
      ['socks', 'Put on a clean pair of socks if you wear them.', 'feet'],
      ['hand', 'Wash your hands before making or eating breakfast.', 'hands'],
    ],
  },
  evening: {
    label: 'Evening', icon: 'moon', description: 'A short routine before bed.',
    tasks: [
      ['face', 'Gently wash your face and pat it dry.', 'face'],
      ['floss', 'Clean between your teeth with floss or an interdental brush.', 'teeth'],
      ['brush', 'Brush with fluoride toothpaste just before bed.', 'teeth'],
    ],
  },
  shower: {
    label: 'Shower', icon: 'shower', description: 'A simple top-to-bottom wash.',
    tasks: [
      ['hair', 'Shampoo your scalp and condition your hair if it needs a wash.', 'hair'],
      ['body', 'Clean underarms and other areas that need washing.', 'skin'],
      ['intimate', 'Gently rinse external genital skin with warm water.', 'intimate'],
      ['feet', 'Wash your feet and dry between each toe.', 'feet'],
    ],
  },
  exercise: {
    label: 'After exercise', icon: 'activity', description: 'Clean up after a match, gym session or sweaty commute.',
    tasks: [
      ['shower', 'Shower when you can to rinse away sweat.', 'skin'],
      ['face', 'Gently wash your face after heavy sweating.', 'face'],
      ['clothes', 'Change out of damp workout clothes and socks.', 'feet', 'workout'],
    ],
  },
};

function showerWith(task) {
  return {
    ...routines.shower,
    tasks: routines.shower.tasks.map((item) => item[0] === 'intimate' ? task : item),
  };
}

export const careGuides = {
  women: {
    label: 'Women’s',
    points: {
      hair: [50.1, 5.9], ears: [54.2, 12.5], face: [47.6, 12.3],
      teeth: [50.7, 14.7], skin: [40.7, 32.6], intimate: [50.0, 48.8],
      hands: [65.1, 54.3], nails: [34.5, 59.8], feet: [52.8, 95.4],
    },
    areas: {
      face: {
        intro: 'Wash gently morning and night. If you wear makeup, remove it before bed, including around the eyes.',
        note: 'Use a gentle makeup remover if needed. Take extra care around the eyes and avoid rubbing.',
        refs: ['face', 'makeup'],
        keywords: areas.face.keywords + ' makeup makeup remover eye makeup',
      },
      skin: {
        steps: [
          'Use warm water and a gentle cleanser on your underarms and areas that need washing.',
          'If you have a fold under your breasts, wash it gently with an unscented cleanser and rinse well.',
          'Pat your skin dry with a clean towel, including the fold under each breast.',
        ],
        refs: ['skin', 'breast'],
        keywords: areas.skin.keywords + ' breast under breasts skin folds chest',
      },
      intimate: {
        label: 'Vulva & intimate care',
        intro: 'The vulva is the external genital area. Rinse it gently with water during your daily wash.',
        steps: [
          'Use plain warm water on the outside and gently pat dry.',
          'Avoid douching, which means rinsing inside the vagina. Skip scented sprays, wipes and washes around the vulva.',
          'After using the toilet, wipe from front to back.',
        ],
        note: 'During your period, wash your hands before and after handling menstrual products.',
        relatedRoutine: 'period',
        refs: ['intimate', 'period'],
        keywords: 'genitals vulva vagina douching period menstrual menstruation groin',
      },
    },
    routines: {
      shower: showerWith(['intimate', 'Rinse the vulva gently with plain warm water.', 'intimate']),
      period: {
        label: 'Period care', icon: 'drop',
        description: 'Use the steps that apply to the menstrual products you use.',
        tasks: [
          ['hands', 'Wash your hands before and after handling menstrual products.', 'hands', 'period'],
          ['change', 'Change pads every few hours. If you use tampons, change them every four to eight hours and never wear one for longer than eight hours.', 'intimate', 'period'],
          ['wash', 'Rinse the vulva with plain water during your daily wash.', 'intimate'],
        ],
      },
    },
  },
  men: {
    label: 'Men’s',
    points: {
      hair: [49.9, 6.0], ears: [53.7, 12.1], face: [47.1, 12.3],
      teeth: [50.5, 14.2], skin: [39.3, 33.3], intimate: [50.1, 51.1],
      hands: [65.3, 54.3], nails: [33.1, 60.5], feet: [53.6, 95.4],
    },
    areas: {
      face: {
        label: 'Face & beard',
        intro: 'Wash your face gently. If you have a beard, clean the hair and the skin underneath it daily.',
        steps: [
          'Wet your face and beard with lukewarm water.',
          'Massage a gentle cleanser into your skin and through facial hair with your fingertips.',
          'Rinse thoroughly and pat dry with a clean towel.',
        ],
        note: 'If you shave, soften the hair with warm water and shave in the direction the hair grows.',
        relatedRoutine: 'beard',
        refs: ['face', 'beard', 'shaving'],
        keywords: areas.face.keywords + ' beard facial hair shaving razor',
      },
      intimate: {
        label: 'Penis & intimate care',
        intro: 'Wash the penis and surrounding skin gently with warm water during your daily wash.',
        steps: [
          'Rinse the external skin with warm water and avoid vigorous scrubbing.',
          'If you have a foreskin that retracts comfortably, gently pull it back, rinse underneath, and return it to its usual position.',
          'Pat the area dry and skip fragranced washes and sprays.',
        ],
        note: 'Avoid forcing a foreskin that does not retract comfortably.',
        refs: ['intimate', 'foreskin'],
        keywords: 'genitals penis foreskin groin testicles scrotum',
      },
    },
    routines: {
      shower: showerWith(['intimate', 'Rinse the penis with warm water, including under a foreskin that retracts comfortably.', 'intimate']),
      beard: {
        label: 'Beard & shaving', icon: 'face',
        description: 'Daily face and beard care, with a step for days you shave.',
        tasks: [
          ['wash', 'Wash your face and the skin under any facial hair with a gentle cleanser.', 'face', 'beard'],
          ['shave', 'If you shave, wet the hair, apply shaving cream, and shave in the direction the hair grows.', 'face', 'shaving'],
          ['rinse', 'Rinse your skin and pat dry with a clean towel.', 'face'],
        ],
      },
    },
  },
};
