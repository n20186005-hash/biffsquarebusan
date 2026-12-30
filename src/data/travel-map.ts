import en from './travel-map/en.json';
import zh from './travel-map/zh.json';
import ja from './travel-map/ja.json';
import ko from './travel-map/ko.json';

export const travelMapPath = 'busan-travel-map';

// Hand-drawn schematic coordinates, grouped by itinerary.
export const mapGroups = {
  culture: {
    color: "#9b3927",
    dash: "13 7",
    area: {
      x: 203,
      y: 297
    },
    points: {
      "jagalchi-market": {
        x: 217,
        y: 384,
        label: "1"
      },
      "biff-square": {
        x: 193,
        y: 355,
        label: "2"
      },
      "gukje-market": {
        x: 214,
        y: 327,
        label: "3"
      },
      "bupyeong-kkangtong-market": {
        x: 173,
        y: 322,
        label: "4"
      }
    }
  },
  ecology: {
    color: "#276742",
    dash: "5 7",
    area: {
      x: 102,
      y: 345
    },
    points: {
      "eulsukdo-eco-park": {
        x: 113,
        y: 406,
        label: "1"
      },
      "nakdong-estuary-eco-center": {
        x: 81,
        y: 436,
        label: "2"
      },
      "eulsukdo-migratory-bird-park": {
        x: 96,
        y: 477,
        label: "3"
      }
    }
  },
  coast: {
    color: "#145b79",
    dash: "15 6 3 6",
    area: {
      x: 173,
      y: 412
    },
    points: {
      "songdo-beach": {
        x: 185,
        y: 447,
        label: "1"
      },
      "songdo-marine-cable-car": {
        x: 217,
        y: 459,
        label: "2"
      },
      "amnam-park": {
        x: 182,
        y: 505,
        label: "3"
      },
      "songdo-yonggung-bridge": {
        x: 219,
        y: 530,
        label: "4"
      }
    }
  },
  family: {
    color: "#68418b",
    dash: "9 5 3 5",
    area: {
      x: 306,
      y: 415
    },
    points: {
      "yeongdo-bridge": {
        x: 263,
        y: 388,
        label: "1"
      },
      "national-maritime-museum": {
        x: 322,
        y: 456,
        label: "2"
      },
      taejongdae: {
        x: 352,
        y: 507,
        label: "3"
      }
    }
  },
  countryside: {
    color: "#7d5210",
    dash: "4 5",
    area: {
      x: 546,
      y: 158
    },
    points: {
      "jukseong-dream-open-set": {
        x: 535,
        y: 208,
        label: "1"
      },
      hwanghakdae: {
        x: 566,
        y: 230,
        label: "2"
      },
      "jukseong-port": {
        x: 555,
        y: 266,
        label: "3"
      }
    }
  }
} as const;

export const travelMap = { en, zh, ja, ko };
