// Auto-generated from aoe4world/data @ 4152ba7. Do not edit by hand.
export const dataCommit = "4152ba7";
export const dataDate = "2026-12-07";
export const dataPatch = "17.1.12388";

export const units = [
 {
  "id": "akinji",
  "name": "Akinji",
  "unique": true,
  "civs": [
   "ot"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/akinji-2.png",
  "description": "Highly mobile long ranged cavalry which fires two arrows in quick succession. \n+ High mobility\n- Weak vs ranged units",
  "traits": {
   "en": [
    "+ High mobility",
    "- Weak vs ranged units"
   ],
   "de": [
    "+ Hohe Mobilität",
    "- Schwach gegen Fernkämpfer"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 95,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 80,
   "wood": 80,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 1,
   "time": 24
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 7,
    "speed": 2.625,
    "range": 4.5,
    "burst": false,
    "modifiers": [],
    "burstCount": 2
   }
  ],
  "ages": {
   "2": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 80,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 7,
      "speed": 2.625,
      "range": 4.5,
      "burst": false,
      "modifiers": [],
      "burstCount": 2
     }
    ]
   },
   "3": {
    "hp": 105,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 80,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 9,
      "speed": 2.625,
      "range": 4.5,
      "burst": false,
      "modifiers": [],
      "burstCount": 2
     }
    ]
   },
   "4": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 80,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 12,
      "speed": 2.625,
      "range": 4.5,
      "burst": false,
      "modifiers": [],
      "burstCount": 2
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "amir-warrior",
  "name": "Amir Warrior",
  "unique": false,
  "civs": [
   "tug"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/amir-warrior-1.png",
  "description": "Powerful Heavy Infantry trained for free that excels in combat near to Tughlaqabad Forts. \n+ No population cost\n+ High health and armor\n- Rapidly loses strength away from Tughlaqabad Forts\n- Countered by Crossbowmen",
  "traits": {
   "en": [
    "+ No population cost",
    "+ High health and armor",
    "- Rapidly loses strength away from Tughlaqabad Forts",
    "- Countered by Crossbowmen"
   ],
   "de": [
    "+ Keine Bevölkerungskosten",
    "+ Hohe Gesundheit und Rüstung",
    "- Verliert abseits von Tughlaqabad-Forts schnell an Kraft",
    "- Kann durch Armbrustschützen gekontert werden"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 180,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.125,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 80,
   "popcap": 0,
   "time": 20.5
  },
  "weapons": [
   {
    "name": "Khanda",
    "type": "melee",
    "damage": 12,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 180,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 0,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "arbaletrier",
  "name": "Arbalétrier",
  "unique": false,
  "civs": [
   "by",
   "fr",
   "je"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/arbaletrier-3.png",
  "description": "High damage ranged unit with a defensive pavise shield. Best used when supported by others.\n+ Anti-heavy specialist\n+ Comes with melee armor\n- Low health\n- Countered by Horsemen\n\nMercenary that can be purchased per 4 units for a total of 440 Olive Oil.\n\nThis Mercenary can only be purchased on Mercenary Houses built near a neutral Trade Post that list this unit. The chance of this unit being available on a Trade Post is 20%.",
  "traits": {
   "en": [
    "+ Anti-heavy specialist",
    "+ Comes with melee armor",
    "- Low health",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Spezialeinheit gegen schwere Einheiten",
    "+ Mit Nahkampfrüstung",
    "- Niedrige Gesundheit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "crossbowman",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 80,
  "armor": {
   "melee": 1,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 22.5
  },
  "weapons": [
   {
    "name": "Crossbow",
    "type": "ranged",
    "damage": 11,
    "speed": 2.125,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 80,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 11,
      "speed": 2.125,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 2,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 14,
      "speed": 2.125,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "archer",
  "name": "Archer",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "by",
   "ch",
   "de",
   "fr",
   "gol",
   "hr",
   "je",
   "kt",
   "ma",
   "mo",
   "ot",
   "ru",
   "tug",
   "vik"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/archer-2.png",
  "description": "Cheap ranged infantry with good damage vs. unarmored targets.\n+ High rate of fire\n- Weak against high ranged armor targets\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High rate of fire",
    "- Weak against high ranged armor targets",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hohe Feuerrate",
    "- Schwach gegen weit entfernte gepanzerte Ziele",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "archer",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 70,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 30,
   "wood": 50,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 80,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 5,
    "speed": 1.625,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 30,
     "wood": 50,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 5,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 30,
     "wood": 50,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 7,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 30,
     "wood": 50,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 8,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "atakebune",
  "name": "Atakebune",
  "unique": true,
  "civs": [
   "ja",
   "sen"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/atakebune-4.png",
  "description": "Large sailed war vessel armed with rockets.\n+ Anti-structure specialist\n- Vulnerable vs. Incendiary Ships\n- Low movement speed",
  "traits": {
   "en": [
    "+ Anti-structure specialist",
    "- Vulnerable vs. Incendiary Ships",
    "- Low movement speed"
   ],
   "de": [
    "+ Effektiv gegen Gebäude",
    "- Anfällig gegen Brandschiffe",
    "- Geringe Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Warship"
  ],
  "classes": [
   "gunpowder",
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 700,
  "armor": {
   "melee": 0,
   "ranged": 5
  },
  "movement": 1.25,
  "costs": {
   "food": 100,
   "wood": 220,
   "gold": 220,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 540,
   "popcap": 5,
   "time": 45
  },
  "weapons": [
   {
    "name": "Rocket",
    "type": "siege",
    "damage": 40,
    "speed": 5.5,
    "range": 9,
    "burst": false,
    "modifiers": [
     {
      "value": 50,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 700,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 100,
     "wood": 220,
     "gold": 220,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 540,
     "popcap": 5,
     "time": 45
    },
    "weapons": [
     {
      "name": "Rocket",
      "type": "siege",
      "damage": 40,
      "speed": 5.5,
      "range": 9,
      "burst": false,
      "modifiers": [
       {
        "value": 50,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "atgeirmadr",
  "name": "Atgeirmaðr",
  "unique": true,
  "civs": [
   "mac"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/atgeirmadr-1.png",
  "description": "Infantry best used against mounted units. Attacks faster with nearby Varangians.\n+ Anti-cavalry specialist\n+ Additional damage against Elephants\n- Weak against armored infantry\n- Countered by Archers",
  "traits": {
   "en": [
    "+ Anti-cavalry specialist",
    "+ Additional damage against Elephants",
    "- Weak against armored infantry",
    "- Countered by Archers"
   ],
   "de": [
    "+ Anti-Kavallerie-Spezialisten",
    "+ Zusätzlicher Schaden bei Elefanten",
    "- Konter durch Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Varangian Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military",
   "spearman"
  ],
  "category": "infanterie",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 70,
   "wood": 20,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 90,
   "popcap": 1,
   "time": 17
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 7,
    "speed": 1.875,
    "range": 0.4425,
    "burst": false,
    "modifiers": [
     {
      "value": 17,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 70,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 7,
      "speed": 1.875,
      "range": 0.4425,
      "burst": false,
      "modifiers": [
       {
        "value": 17,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 70,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 8,
      "speed": 1.875,
      "range": 0.4425,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 24,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 70,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.875,
      "range": 0.4425,
      "burst": false,
      "modifiers": [
       {
        "value": 23,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 150,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.3,
    "costs": {
     "food": 70,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.875,
      "range": 0.4425,
      "burst": false,
      "modifiers": [
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "attack-ship",
  "name": "Attack Ship",
  "unique": false,
  "civs": [
   "mac"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/attack-ship-2.png",
  "description": "Ship equipped with broadside ballistae.\n+ Strong against Arrow Ships\n- Lower maneuverability",
  "traits": {
   "en": [
    "+ Strong against Arrow Ships",
    "- Lower maneuverability"
   ],
   "de": [
    "+ Stark gegen Bogenschützenschiffe",
    "- Schlechte Manövrierfähigkeit"
   ]
  },
  "displayClasses": [
   "Springald Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 450,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.375,
  "costs": {
   "food": 110,
   "wood": 200,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 340,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Ballista",
    "type": "ranged",
    "damage": 35,
    "speed": 4.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 45,
      "property": "rangedAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 55,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 450,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.375,
    "costs": {
     "food": 110,
     "wood": 200,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 35,
      "speed": 4.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 45,
        "property": "rangedAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 55,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "baghlah",
  "name": "Baghlah",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "de",
   "tug"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/baghlah-2.png",
  "description": "Ship equipped with broadside ballistae.\n+ Strong against Arrow Ships\n- Lower maneuverability",
  "traits": {
   "en": [
    "+ Strong against Arrow Ships",
    "- Lower maneuverability"
   ],
   "de": [
    "+ Stark gegen Bogenschützenschiffe",
    "- Schlechte Manövrierfähigkeit"
   ]
  },
  "displayClasses": [
   "Springald Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 450,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.375,
  "costs": {
   "food": 110,
   "wood": 200,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 340,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Ballista",
    "type": "ranged",
    "damage": 35,
    "speed": 4.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 45,
      "property": "rangedAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 55,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 450,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.375,
    "costs": {
     "food": 110,
     "wood": 200,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 35,
      "speed": 4.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 45,
        "property": "rangedAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 55,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "ballista-elephant",
  "name": "Ballista Elephant",
  "unique": true,
  "civs": [
   "tug"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/ballista-elephant-3.png",
  "description": "Ballista mounted elephant effective at dealing with melee infantry and hitting multiple targets.\n+ High health and armor\n+ Bonus damage vs. melee\n- Slow movement speed",
  "traits": {
   "en": [
    "+ High health and armor",
    "+ Bonus damage vs. melee",
    "- Slow movement speed"
   ],
   "de": [
    "+ Hohe Gesundheit und Rüstung",
    "+ Bonusschaden gegen Nahkampf",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Heavy Cavalry",
   "Elephant"
  ],
  "classes": [
   "armored",
   "cavalry",
   "elephant",
   "heavy",
   "military",
   "siege",
   "war_elephant"
  ],
  "category": "belagerung",
  "hp": 400,
  "armor": {
   "melee": 4,
   "ranged": 2
  },
  "movement": 1,
  "costs": {
   "food": 250,
   "wood": 0,
   "gold": 350,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 3,
   "time": 40
  },
  "weapons": [
   {
    "name": "Ballista",
    "type": "ranged",
    "damage": 18,
    "speed": 3.125,
    "range": 7.5,
    "burst": false,
    "modifiers": [
     {
      "value": 15,
      "property": "rangedAttack",
      "groups": [
       [
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 65,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 400,
    "armor": {
     "melee": 4,
     "ranged": 2
    },
    "movement": 1,
    "costs": {
     "food": 250,
     "wood": 0,
     "gold": 350,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 3,
     "time": 40
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 18,
      "speed": 3.125,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 65,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 475,
    "armor": {
     "melee": 5,
     "ranged": 3
    },
    "movement": 1,
    "costs": {
     "food": 250,
     "wood": 0,
     "gold": 350,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 3,
     "time": 40
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 20,
      "speed": 3.125,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 17,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 70,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "baochuan",
  "name": "Baochuan",
  "unique": false,
  "civs": [
   "ch",
   "gol",
   "jin",
   "mo",
   "zx"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/baochuan-4.png",
  "description": "Large sailed war vessel armed with broadside cannons.\n+ Anti-structure specialist\n- Low movement speed",
  "traits": {
   "en": [
    "+ Anti-structure specialist",
    "- Low movement speed"
   ],
   "de": [
    "+ Effektiv gegen Gebäude",
    "- Geringe Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Warship"
  ],
  "classes": [
   "gunpowder",
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 700,
  "armor": {
   "melee": 0,
   "ranged": 5
  },
  "movement": 1.25,
  "costs": {
   "food": 200,
   "wood": 200,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 5,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 45,
    "speed": 5.625,
    "range": 9,
    "burst": false,
    "modifiers": [
     {
      "value": 70,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ],
    "burstCount": 3
   }
  ],
  "ages": {
   "4": {
    "hp": 700,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 200,
     "wood": 200,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 5,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 45,
      "speed": 5.625,
      "range": 9,
      "burst": false,
      "modifiers": [
       {
        "value": 70,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ],
      "burstCount": 3
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "battering-ram",
  "name": "Battering Ram",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "ch",
   "de",
   "en",
   "fr",
   "gol",
   "hl",
   "hr",
   "ja",
   "je",
   "jin",
   "kt",
   "ma",
   "mo",
   "od",
   "ot",
   "ru",
   "sco",
   "sen",
   "tug",
   "vik",
   "zx"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/battering-ram-3.png",
  "description": "Durable infantry transport effective against buildings and walls.\n+ High ranged armor\n+ High health\n- Takes bonus damage from melee attacks\n- Can only attack buildings\n- Slow movement speed",
  "traits": {
   "en": [
    "+ High ranged armor",
    "+ High health",
    "- Takes bonus damage from melee attacks",
    "- Can only attack buildings"
   ],
   "de": [
    "+ Hohe Fernkampfrüstung",
    "+ Hohe Gesundheit"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege",
   "ranged"
  ],
  "category": "belagerung",
  "hp": 410,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 95
  },
  "movement": 0.75,
  "costs": {
   "food": 0,
   "wood": 200,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 200,
   "popcap": 1,
   "time": 35
  },
  "weapons": [],
  "ages": {
   "1": {
    "hp": 410,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 200,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 35
    },
    "weapons": [],
    "resistance": {
     "melee": 0,
     "ranged": 95
    }
   },
   "2": {
    "hp": 410,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 200,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 35
    },
    "weapons": [],
    "resistance": {
     "melee": 0,
     "ranged": 95
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "batu-khan",
  "name": "Batu Khan",
  "unique": true,
  "civs": [
   "gol"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/batu-khan-2.png",
  "description": "Melee cavalry leader that buffs the attack damage of nearby allies while the Khan is attacking. Can only be recruited from the Golden Tent.\n+ Durable heavy cavalry\n+ Automatically improves with each Age\n- Only one Khan per Golden Horde player",
  "traits": {
   "en": [
    "+ Durable heavy cavalry",
    "+ Automatically improves with each Age",
    "- Only one Khan per Golden Horde player"
   ],
   "de": [
    "+ Robuste schwere Kavallerie.",
    "+ Verbessert sich automatisch mit jedem Zeitalter",
    "- Nur ein Khan pro Spieler der Goldenen Horde"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "khan",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 190,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 140,
   "oliveoil": 0,
   "silver": 0,
   "total": 140,
   "popcap": 1,
   "time": 22.5
  },
  "weapons": [
   {
    "name": "Mace",
    "type": "melee",
    "damage": 10,
    "speed": 1.375,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 20,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 190,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 140,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 10,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 20,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 350,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 140,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 19,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 31,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 575,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 140,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 24,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 36,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "bed-crossbow",
  "name": "Bed Crossbow",
  "unique": true,
  "civs": [
   "jin"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/bed-crossbow-2.png",
  "description": "Anti-melee infantry siege weapon. Fires a burst of bolts that pierce multiple units.\n+ Does not require setup to fire\n+ Bonus damage vs. melee infantry\n- Weak to melee attacks",
  "traits": {
   "en": [
    "+ Does not require setup to fire",
    "+ Bonus damage vs. melee infantry",
    "- Weak to melee attacks"
   ],
   "de": [
    "+ Muss zum Abfeuern nicht erst aufgebaut werden",
    "+ Zusätzlicher Schaden gegen Nahkampfinfanterie",
    "- Schwach bei Nahkampfangriffen"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 60
  },
  "movement": 0.91,
  "costs": {
   "food": 0,
   "wood": 125,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 225,
   "popcap": 2,
   "time": 15
  },
  "weapons": [
   {
    "name": "Bed Crossbow",
    "type": "ranged",
    "damage": 10,
    "speed": 3.125,
    "range": 7.5,
    "burst": false,
    "modifiers": [
     {
      "value": 6,
      "property": "rangedAttack",
      "groups": [
       [
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ],
    "burstCount": 2
   }
  ],
  "ages": {
   "2": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.91,
    "costs": {
     "food": 0,
     "wood": 125,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 225,
     "popcap": 2,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bed Crossbow",
      "type": "ranged",
      "damage": 10,
      "speed": 3.125,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ],
      "burstCount": 2
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 60
    }
   },
   "3": {
    "hp": 95,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 0.91,
    "costs": {
     "food": 0,
     "wood": 125,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 225,
     "popcap": 2,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bed Crossbow",
      "type": "ranged",
      "damage": 11,
      "speed": 3.125,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 15,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ],
      "burstCount": 2
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 60
    }
   },
   "4": {
    "hp": 115,
    "armor": {
     "melee": 2,
     "ranged": 0
    },
    "movement": 0.91,
    "costs": {
     "food": 0,
     "wood": 125,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 225,
     "popcap": 2,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bed Crossbow",
      "type": "ranged",
      "damage": 14,
      "speed": 3.125,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 20,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ],
      "burstCount": 2
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 60
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "bedouin-skirmisher",
  "name": "Bedouin Skirmisher",
  "unique": true,
  "civs": [
   "ay"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/bedouin-skirmisher-2.png",
  "description": "Ranged infantry wielding a javelin to fend off lightly armored enemies.\n+ Bonus against light infantry\n+ Long Range\n- Weak against cavalry\n\nRequires the Trade Wing: Bazaar",
  "traits": {
   "en": [
    "+ Bonus against light infantry",
    "+ Long Range",
    "- Weak against cavalry"
   ],
   "de": [
    "+ Bonus gegen leichte Infanterieeinheiten",
    "+ Große Reichweite",
    "- Schwach gegen Kavallerie"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.25,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Javelin",
    "type": "ranged",
    "damage": 8,
    "speed": 2.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 8,
      "property": "rangedAttack",
      "groups": [
       [
        "infantry",
        "light"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.25,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 8,
      "speed": 2.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "infantry",
          "light"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "bedouin-swordsman",
  "name": "Bedouin Swordsman",
  "unique": true,
  "civs": [
   "ay"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/bedouin-swordsman-1.png",
  "description": "Master Swordsman who excels in melee combat\n+ Bonus vs Melee units\n- Weak to ranged units\n\nRequires the Trade Wing: Bazaar",
  "traits": {
   "en": [
    "+ Bonus vs Melee units",
    "- Weak to ranged units"
   ],
   "de": [
    "+ Bonus gegen Nahkampfeinheiten",
    "- Schwach gegenüber Fernkampfeinheiten"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 160,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 60,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 60,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Short Sword",
    "type": "melee",
    "damage": 11,
    "speed": 1.125,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "melee"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 160,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 60,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Short Sword",
      "type": "melee",
      "damage": 11,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "melee"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "berserker",
  "name": "Berserker",
  "unique": true,
  "civs": [
   "vik"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/berserker-1.png",
  "description": "Fast and light infantry that have good damage and are effective against light units.\n+ High movement\n+ When health is below 25% they will heal and get increased damage\n- Low Armor\n- Countered by Archers",
  "traits": {
   "en": [
    "+ High movement",
    "+ When health is below 25% they will heal and get increased damage",
    "- Low Armor",
    "- Countered by Archers"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Wenn die Gesundheit unter 25 % fällt, wird sie geheilt und erhält erhöhten Schaden",
    "- Niedrige Rüstung",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.3,
  "costs": {
   "food": 75,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 115,
   "popcap": 1,
   "time": 22
  },
  "weapons": [
   {
    "name": "Bearded Axe",
    "type": "melee",
    "damage": 8,
    "speed": 1.25,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "1": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.3,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 22
    },
    "weapons": [
     {
      "name": "Bearded Axe",
      "type": "melee",
      "damage": 8,
      "speed": 1.25,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "2": {
    "hp": 105,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.38,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 22
    },
    "weapons": [
     {
      "name": "Bearded Axe",
      "type": "melee",
      "damage": 12,
      "speed": 1.25,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 125,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.38,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 22
    },
    "weapons": [
     {
      "name": "Bearded Axe",
      "type": "melee",
      "damage": 14,
      "speed": 1.25,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 145,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.38,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 22
    },
    "weapons": [
     {
      "name": "Bearded Axe",
      "type": "melee",
      "damage": 16,
      "speed": 1.25,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "black-rider",
  "name": "Black Rider",
  "unique": true,
  "civs": [
   "hr"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/black-rider-4.png",
  "description": "Expensive cavalry with high armor and a powerful arquebus. Effective against melee units. Has the Caracole ability.\nOnly 6 Riders can be trained for each standing Keep built.\n+ Heavy armor\n- Countered by Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "- Countered by Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "- Konter durch Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Ranged Gunpowder Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "gunpowder",
   "heavy",
   "horse",
   "knight",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 225,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 150,
   "wood": 0,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 300,
   "popcap": 1,
   "time": 30
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 45,
    "speed": 2.125,
    "range": 4,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 225,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 150,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 300,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 45,
      "speed": 2.125,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "bogmadr",
  "name": "Bogmaðr",
  "unique": true,
  "civs": [
   "mac"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/bogmadr-2.png",
  "description": "Ranged infantry with good damage vs. unarmored targets. Has an ability to pierce enemy armor for reduced move speed.\n+ High rate of fire\n- Weak against armored targets\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High rate of fire",
    "- Weak against armored targets",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hohe Feuerrate.",
    "- Schwach gegen gepanzerte Ziele",
    "- Konter durch Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Varangian Infantry"
  ],
  "classes": [
   "archer",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 80,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 40,
   "wood": 50,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 90,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 5,
    "speed": 1.625,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 40,
     "wood": 50,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 5,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 40,
     "wood": 50,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 7,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 40,
     "wood": 50,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 8,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "bombard",
  "name": "Bombard",
  "unique": false,
  "civs": [
   "by",
   "ch",
   "de",
   "en",
   "gol",
   "ja",
   "jin",
   "ma",
   "mac",
   "mo",
   "ru",
   "sen",
   "tug",
   "vik",
   "zx"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/bombard-4.png",
  "description": "Intimidating siege gun excellent against buildings or any stubborn targets.\n+ High damage\n- Must be set up to fire",
  "traits": {
   "en": [
    "+ High damage",
    "- Must be set up to fire"
   ],
   "de": [
    "+ Hoher Schaden",
    "- Muss vor dem Einsatz aufgebaut werden"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 210,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.75,
  "costs": {
   "food": 0,
   "wood": 350,
   "gold": 500,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 850,
   "popcap": 3,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 55,
    "speed": 5.375,
    "range": 10,
    "burst": false,
    "modifiers": [
     {
      "value": 410,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 375,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 50,
      "property": "siegeAttack",
      "groups": [
       [
        "infantry"
       ]
      ]
     },
     {
      "value": 50,
      "property": "siegeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 210,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 350,
     "gold": 500,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 850,
     "popcap": 3,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 55,
      "speed": 5.375,
      "range": 10,
      "burst": false,
      "modifiers": [
       {
        "value": 410,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 375,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 50,
        "property": "siegeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       },
       {
        "value": 50,
        "property": "siegeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "bondi",
  "name": "Bondi",
  "unique": true,
  "civs": [
   "vik"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/bondi-1.png",
  "description": "Infantry best used against mounted units with increased health and armor. While they are near other Bondi they form a shield wall giving them bonus health.\n+ Anti-cavalry specialist\n+ Additional damage against Elephants\n- More expensive\n- Weak against heavy infantry\n- Countered by Archers",
  "traits": {
   "en": [
    "+ Anti-cavalry specialist",
    "+ Additional damage against Elephants",
    "- More expensive",
    "- Weak against heavy infantry"
   ],
   "de": [
    "+ Anti-Kavallerie-Spezialeinheit",
    "+ Zusätzlicher Schaden bei Elefanten",
    "- Kostspieliger",
    "- Schwach gegen schwere Infanterie"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 90,
  "armor": {
   "melee": 1,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 85,
   "wood": 15,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 100,
   "popcap": 1,
   "time": 17
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 7,
    "speed": 1.875,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 17,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 90,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 85,
     "wood": 15,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 100,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 7,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 17,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 105,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 85,
     "wood": 15,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 100,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 8,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 24,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 125,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 85,
     "wood": 15,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 100,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 23,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 145,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.3,
    "costs": {
     "food": 85,
     "wood": 15,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 100,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "border-reiver",
  "name": "Border Reiver",
  "unique": true,
  "civs": [
   "sco"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/border-reiver-4.png",
  "description": "Fast moving light cavalry that excel at countering ranged cavalry and raiding.\n+ Uses Torches when attacking buildings\n+ Bonus damage to ranged cavalry\n- Low Health\n- Countered by Horseman and Archers",
  "traits": {
   "en": [
    "+ Uses Torches when attacking buildings",
    "+ Bonus damage to ranged cavalry",
    "- Low Health",
    "- Countered by Horseman and Archers"
   ],
   "de": [
    "+ Verwendet Fackeln beim Angriff auf Gebäude",
    "+ Bonusschaden gegen Fernkampfkavallerie",
    "- Niedrige Gesundheit",
    "- Konter: Reiter und Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Gunpowder Cavalry"
  ],
  "classes": [
   "cavalry",
   "gunpowder",
   "horse",
   "light_gunpowder",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 140,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.6875,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 17
  },
  "weapons": [
   {
    "name": "Pistol",
    "type": "ranged",
    "damage": 19,
    "speed": 2.125,
    "range": 3.75,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "cavalry",
        "archer"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.6875,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Pistol",
      "type": "ranged",
      "damage": 19,
      "speed": 2.125,
      "range": 3.75,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "cavalry",
          "archer"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "buddhist-monk",
  "name": "Buddhist Monk",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/buddhist-monk-3.png",
  "description": "Support unit with the ability to decrease enemy attack damage. Can pick up Relics, convert enemy units, and capture Sacred Sites.\n+ Reduced cost\n+ Conversion enhances friendly unit damage\n+ Automatically reduces enemy attack damage\n+ Heals units",
  "traits": {
   "en": [
    "+ Reduced cost",
    "+ Conversion enhances friendly unit damage",
    "+ Automatically reduces enemy attack damage",
    "+ Heals units"
   ],
   "de": [
    "+ Reduzierte Kosten",
    "+ Bekehrung erhöht den Schaden verbündeter Einheiten",
    "+ Verringert automatisch gegnerischen Angriffsschaden",
    "+ Heilt Einheiten"
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 80,
   "popcap": 1,
   "time": 30
  },
  "weapons": [],
  "ages": {
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "camel-archer",
  "name": "Camel Archer",
  "unique": true,
  "civs": [
   "ab",
   "by"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/camel-archer-2.png",
  "description": "Highly mobile and durable ranged unit.\n+Bonus damage vs Spearmen\n-High cost",
  "traits": {
   "en": [],
   "de": [
    "+ Bonusschaden gegen Speerkämpfer",
    "- Hohe Kosten"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry",
   "Camel"
  ],
  "classes": [
   "archer",
   "camel",
   "cavalry",
   "cavalry_archer",
   "military",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 150,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 170,
   "wood": 60,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 230,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 11,
    "speed": 1.375,
    "range": 3.75,
    "burst": false,
    "modifiers": [
     {
      "value": 11,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 11,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 150,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 170,
     "wood": 60,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 11,
      "speed": 1.375,
      "range": 3.75,
      "burst": false,
      "modifiers": [
       {
        "value": 11,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 11,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 175,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 170,
     "wood": 60,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 13,
      "speed": 1.375,
      "range": 3.75,
      "burst": false,
      "modifiers": [
       {
        "value": 13,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 13,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 200,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 170,
     "wood": 60,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 14,
      "speed": 1.375,
      "range": 3.75,
      "burst": false,
      "modifiers": [
       {
        "value": 14,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 14,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "camel-lancer",
  "name": "Camel Lancer",
  "unique": true,
  "civs": [
   "ay"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/camel-lancer-3.png",
  "description": "Higher mobility Lancer with a more powerful charge, but less powerful melee attack. Effective against most units.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "camel",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 210,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 130,
   "wood": 0,
   "gold": 110,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 22,
    "speed": 1.375,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 32,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 210,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 130,
     "wood": 0,
     "gold": 110,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 22,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 32,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 245,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 130,
     "wood": 0,
     "gold": 110,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 27,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 39,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "camel-rider",
  "name": "Camel Rider",
  "unique": true,
  "civs": [
   "ab",
   "by"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/camel-rider-3.png",
  "description": "Highly mobile and durable melee unit effective against all cavalry.\n+Bonus damage to cavalry\n+Causes enemy cavalry to deal less damage\n-High cost",
  "traits": {
   "en": [],
   "de": [
    "+ Bonusschaden gegen Kavallerie",
    "+ Verringert den Angriffsschaden gegnerischer Kavallerie",
    "- Kostspielig"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry",
   "Camel"
  ],
  "classes": [
   "camel",
   "cavalry",
   "cavalry_light",
   "melee",
   "military"
  ],
  "category": "kavallerie",
  "hp": 270,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 130,
   "wood": 45,
   "gold": 45,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 220,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 14,
    "speed": 1.125,
    "range": 0.42,
    "burst": false,
    "modifiers": [
     {
      "value": 14,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 270,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 130,
     "wood": 45,
     "gold": 45,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 14,
      "speed": 1.125,
      "range": 0.42,
      "burst": false,
      "modifiers": [
       {
        "value": 14,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 320,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 130,
     "wood": 45,
     "gold": 45,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 16,
      "speed": 1.125,
      "range": 0.42,
      "burst": false,
      "modifiers": [
       {
        "value": 16,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "cannon",
  "name": "Cannon",
  "unique": false,
  "civs": [
   "by",
   "fr",
   "je",
   "mac"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/cannon-4.png",
  "description": "Most powerful siege cannon. Excellent against buildings or any stubborn targets.\n+ Bonus damage to buildings",
  "traits": {
   "en": [
    "+ Bonus damage to buildings"
   ],
   "de": [
    "+ Bonusschaden gegen Gebäude"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 190,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.875,
  "costs": {
   "food": 0,
   "wood": 300,
   "gold": 600,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 900,
   "popcap": 3,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 60,
    "speed": 5.375,
    "range": 10,
    "burst": false,
    "modifiers": [
     {
      "value": 500,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 450,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 55,
      "property": "siegeAttack",
      "groups": [
       [
        "infantry"
       ]
      ]
     },
     {
      "value": 55,
      "property": "siegeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 190,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.875,
    "costs": {
     "food": 0,
     "wood": 300,
     "gold": 600,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 900,
     "popcap": 3,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 60,
      "speed": 5.375,
      "range": 10,
      "burst": false,
      "modifiers": [
       {
        "value": 500,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 450,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 55,
        "property": "siegeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       },
       {
        "value": 55,
        "property": "siegeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "carrack",
  "name": "Carrack",
  "unique": false,
  "civs": [
   "by",
   "en",
   "fr",
   "hl",
   "hr",
   "je",
   "od",
   "ot",
   "sco"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/carrack-4.png",
  "description": "Large sailed war vessel armed with broadside cannons.\n+ Anti-structure specialist\n- Low movement speed",
  "traits": {
   "en": [
    "+ Anti-structure specialist",
    "- Low movement speed"
   ],
   "de": [
    "+ Effektiv gegen Gebäude",
    "- Geringe Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Warship"
  ],
  "classes": [
   "gunpowder",
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 700,
  "armor": {
   "melee": 0,
   "ranged": 5
  },
  "movement": 1.25,
  "costs": {
   "food": 200,
   "wood": 200,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 5,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 45,
    "speed": 5.625,
    "range": 9,
    "burst": false,
    "modifiers": [
     {
      "value": 70,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ],
    "burstCount": 3
   }
  ],
  "ages": {
   "4": {
    "hp": 700,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 200,
     "wood": 200,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 5,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 45,
      "speed": 5.625,
      "range": 9,
      "burst": false,
      "modifiers": [
       {
        "value": 70,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ],
      "burstCount": 3
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "cataphract",
  "name": "Cataphract",
  "unique": true,
  "civs": [
   "by",
   "mac"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/cataphract-3.png",
  "description": "Expensive cavalry with high damage and a powerful Trample ability that charges through enemies.\n+ Heavy armor\n+ Trample deals area damage\n- No base charge attack\n- Slower move speed\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Trample deals area damage",
    "- No base charge attack",
    "- Slower move speed"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Niedertrampeln verursacht Flächenschaden",
    "- Kein Basis-Sturmangriff",
    "- Langsamere Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 360,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 180,
   "wood": 0,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 330,
   "popcap": 1,
   "time": 40
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 27,
    "speed": 1.375,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 36,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 360,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 180,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 330,
     "popcap": 1,
     "time": 40
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 27,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 36,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 405,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 180,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 330,
     "popcap": 1,
     "time": 40
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 32,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 36,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "cateran",
  "name": "Cateran",
  "unique": true,
  "civs": [
   "sco"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/cateran-2.png",
  "description": "Swift light melee infantry with bonus damage against workers and buildings.\n+ Fast move speed\n+ Stronger torch\n- Countered by Archers, Knights, Lancers",
  "traits": {
   "en": [
    "+ Fast move speed",
    "+ Stronger torch",
    "- Countered by Archers, Knights, Lancers"
   ],
   "de": [
    "+ Schnelle Bewegungsgeschwindigkeit",
    "+ Stärkere Fackel",
    "- Konter: Bogenschützen, Ritter und Lanzenreiter"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry",
   "Highland Warrior"
  ],
  "classes": [
   "infantry",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 110,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.5,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 90,
   "popcap": 1,
   "time": 10
  },
  "weapons": [
   {
    "name": "Axe",
    "type": "melee",
    "damage": 9,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "meleeAttack",
      "groups": [
       [
        "worker"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 10
    },
    "weapons": [
     {
      "name": "Axe",
      "type": "melee",
      "damage": 9,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "worker"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 135,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 10
    },
    "weapons": [
     {
      "name": "Axe",
      "type": "melee",
      "damage": 11,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "worker"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 155,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 10
    },
    "weapons": [
     {
      "name": "Axe",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "worker"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "cheirosiphon",
  "name": "Cheirosiphon",
  "unique": true,
  "civs": [
   "by",
   "mac"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/cheirosiphon-3.png",
  "description": "Durable infantry transport equipped with Greek Fire, effective against Buildings and Walls.\n+ Greek Fire persists on ground\n+ High ranged armor\n+ High health\n- Only attacks buildings\n- Slow move speed",
  "traits": {
   "en": [
    "+ Greek Fire persists on ground",
    "+ High ranged armor",
    "+ High health",
    "- Only attacks buildings"
   ],
   "de": [
    "+ Griechisches Feuer verweilt am Boden",
    "+ Hohe Fernkampfrüstung",
    "+ Hohe Trefferpunkte",
    "- Greift nur Gebäude an"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 330,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 95
  },
  "movement": 0.75,
  "costs": {
   "food": 0,
   "wood": 200,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 260,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Greek Fire",
    "type": "siege",
    "damage": 10,
    "speed": 8.25,
    "range": 2.5,
    "burst": false,
    "modifiers": [
     {
      "value": 5,
      "property": "siegeAttack",
      "groups": [
       [
        "wall"
       ]
      ]
     }
    ],
    "burstCount": 28
   }
  ],
  "ages": {
   "3": {
    "hp": 330,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 200,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 260,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Greek Fire",
      "type": "siege",
      "damage": 10,
      "speed": 8.25,
      "range": 2.5,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "siegeAttack",
        "groups": [
         [
          "wall"
         ]
        ]
       }
      ],
      "burstCount": 28
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 95
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "chevalier-confrere",
  "name": "Chevalier Confrere",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/chevalier-confrere-2.png",
  "description": "Heavy cavalry with high damage. Gains health from nearby Heavy Cavalry.\n+ Cheaper than a regular knight\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Cheaper than a regular knight",
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Günstiger als ein normaler Ritter",
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 160,
  "armor": {
   "melee": 2,
   "ranged": 2
  },
  "movement": 1.625,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 170,
   "popcap": 1,
   "time": 26
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 14,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 21,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 160,
    "armor": {
     "melee": 2,
     "ranged": 2
    },
    "movement": 1.625,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 170,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 14,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 21,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 190,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 170,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 17,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 26,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 230,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 170,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 21,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 32,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "clocktower-battering-ram",
  "name": "Clocktower Battering Ram",
  "unique": false,
  "civs": [
   "ch"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/clocktower-battering-ram-3.png",
  "description": "Durable infantry transport effective against buildings and walls.\n+ High ranged armor\n+ High health\n- Takes bonus damage from melee attacks\n- Can only attack buildings\n- Slow movement speed",
  "traits": {
   "en": [
    "+ High ranged armor",
    "+ High health",
    "- Takes bonus damage from melee attacks",
    "- Can only attack buildings"
   ],
   "de": [
    "+ Hohe Fernkampfrüstung",
    "+ Hohe Gesundheit"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 410,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 95
  },
  "movement": 0.75,
  "costs": {
   "food": 0,
   "wood": 200,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 200,
   "popcap": 1,
   "time": 35
  },
  "weapons": [],
  "ages": {
   "3": {
    "hp": 410,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 200,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 35
    },
    "weapons": [],
    "resistance": {
     "melee": 0,
     "ranged": 95
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "clocktower-bombard",
  "name": "Clocktower Bombard",
  "unique": false,
  "civs": [
   "ch"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/clocktower-bombard-4.png",
  "description": "Intimidating siege gun excellent against buildings or any stubborn targets.\n+ High damage\n- Must be set up to fire",
  "traits": {
   "en": [
    "+ High damage",
    "- Must be set up to fire"
   ],
   "de": [
    "+ Hoher Schaden",
    "- Muss vor dem Einsatz aufgebaut werden"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 210,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.75,
  "costs": {
   "food": 0,
   "wood": 350,
   "gold": 500,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 850,
   "popcap": 3,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 55,
    "speed": 5.375,
    "range": 10,
    "burst": false,
    "modifiers": [
     {
      "value": 410,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 375,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 50,
      "property": "siegeAttack",
      "groups": [
       [
        "infantry"
       ]
      ]
     },
     {
      "value": 50,
      "property": "siegeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 210,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 350,
     "gold": 500,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 850,
     "popcap": 3,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 55,
      "speed": 5.375,
      "range": 10,
      "burst": false,
      "modifiers": [
       {
        "value": 410,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 375,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 50,
        "property": "siegeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       },
       {
        "value": 50,
        "property": "siegeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "clocktower-counterweight-trebuchet",
  "name": "Clocktower Counterweight Trebuchet",
  "unique": false,
  "civs": [
   "ch"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/clocktower-counterweight-trebuchet-3.png",
  "description": "Powerful siege engine effective at destroying buildings and walls over a great distance.\n+ Bonus damage vs buildings\n- Must be set up to fire\n- Inaccurate against units",
  "traits": {
   "en": [
    "+ Bonus damage vs buildings",
    "- Must be set up to fire",
    "- Inaccurate against units"
   ],
   "de": [
    "+ Bonusschaden gegen Gebäude",
    "- Muss vor dem Einsatz aufgebaut werden",
    "- Ungenau gegen Einheiten"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 140,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 80
  },
  "movement": 0.625,
  "costs": {
   "food": 0,
   "wood": 400,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 550,
   "popcap": 2,
   "time": 30
  },
  "weapons": [
   {
    "name": "Trebuchet",
    "type": "siege",
    "damage": 40,
    "speed": 11.375,
    "range": 16,
    "burst": false,
    "modifiers": [
     {
      "value": 350,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 200,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.625,
    "costs": {
     "food": 0,
     "wood": 400,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 550,
     "popcap": 2,
     "time": 30
    },
    "weapons": [
     {
      "name": "Trebuchet",
      "type": "siege",
      "damage": 40,
      "speed": 11.375,
      "range": 16,
      "burst": false,
      "modifiers": [
       {
        "value": 350,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 200,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 80
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "clocktower-nest-of-bees",
  "name": "Clocktower Nest of Bees",
  "unique": true,
  "civs": [
   "ch"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/clocktower-nest-of-bees-3.png",
  "description": "Innovative field weapon capable of firing a barrage of rockets to damage defensive positions and clumped enemy troops.\n+ Good area of effect damage against most targets\n- Slowest movement speed\n- Weak if surrounded",
  "traits": {
   "en": [
    "+ Good area of effect damage against most targets",
    "- Slowest movement speed",
    "- Weak if surrounded"
   ],
   "de": [
    "+ Guter Flächenschaden gegen die meisten Ziele",
    "- Niedrigste Bewegungsgeschwindigkeit",
    "- Schwach bei Umzingelung"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 120,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.8125,
  "costs": {
   "food": 0,
   "wood": 300,
   "gold": 300,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 3,
   "time": 40
  },
  "weapons": [
   {
    "name": "Rocket Arrow",
    "type": "siege",
    "damage": 6,
    "speed": 6.5,
    "range": 7.5,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 2,
      "property": "siegeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ],
    "burstCount": 7
   }
  ],
  "ages": {
   "3": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.8125,
    "costs": {
     "food": 0,
     "wood": 300,
     "gold": 300,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 3,
     "time": 40
    },
    "weapons": [
     {
      "name": "Rocket Arrow",
      "type": "siege",
      "damage": 6,
      "speed": 6.5,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 2,
        "property": "siegeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ],
      "burstCount": 7
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "clocktower-springald",
  "name": "Clocktower Springald",
  "unique": false,
  "civs": [
   "ch"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/clocktower-springald-3.png",
  "description": "Anti-unit siege weapon. Fires bolts that pierce multiple units.\n+ Does not require setup to fire\n+ Bonus damage vs. melee infantry\n- Trivial damage vs. buildings",
  "traits": {
   "en": [
    "+ Does not require setup to fire",
    "+ Bonus damage vs. melee infantry",
    "- Trivial damage vs. buildings"
   ],
   "de": [
    "+ Muss zum Abfeuern nicht erst aufgebaut werden",
    "+ Bonusschaden gegen Nahkampfinfanterie",
    "- Minimaler Schaden gegen Gebäude"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 85,
  "armor": {
   "melee": 3,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 55
  },
  "movement": 0.875,
  "costs": {
   "food": 0,
   "wood": 150,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 250,
   "popcap": 2,
   "time": 20
  },
  "weapons": [
   {
    "name": "Springald",
    "type": "ranged",
    "damage": 15,
    "speed": 3.125,
    "range": 7.5,
    "burst": false,
    "modifiers": [
     {
      "value": 12,
      "property": "rangedAttack",
      "groups": [
       [
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 65,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 85,
    "armor": {
     "melee": 3,
     "ranged": 0
    },
    "movement": 0.875,
    "costs": {
     "food": 0,
     "wood": 150,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 250,
     "popcap": 2,
     "time": 20
    },
    "weapons": [
     {
      "name": "Springald",
      "type": "ranged",
      "damage": 15,
      "speed": 3.125,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 65,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 55
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "condottiero",
  "name": "Condottiero",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/condottiero-4.png",
  "description": "Fast Heavy Infantry that deals more and takes less damage from Gunpowder units.\n+ High damage\n+ Moves quickly\n- High Gold cost",
  "traits": {
   "en": [
    "+ High damage",
    "+ Moves quickly",
    "- High Gold cost"
   ],
   "de": [
    "+ Hohe Schadenswirkung",
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Hohe Goldkosten"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 195,
  "armor": {
   "melee": 2,
   "ranged": 3
  },
  "movement": 1.4375,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 120,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 19
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 16,
    "speed": 1.125,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 16,
      "property": "meleeAttack",
      "groups": [
       [
        "gunpowder"
       ]
      ]
     },
     {
      "value": 16,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 195,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1.4375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 120,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 19
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 16,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 16,
        "property": "meleeAttack",
        "groups": [
         [
          "gunpowder"
         ]
        ]
       },
       {
        "value": 16,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "counterweight-trebuchet",
  "name": "Counterweight Trebuchet",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "by",
   "ch",
   "de",
   "en",
   "fr",
   "hl",
   "hr",
   "ja",
   "je",
   "kt",
   "ma",
   "mac",
   "od",
   "ot",
   "ru",
   "sco",
   "sen",
   "tug",
   "vik",
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/counterweight-trebuchet-3.png",
  "description": "Powerful siege engine effective at destroying buildings and walls over a great distance.\n+ Bonus damage vs buildings\n- Must be set up to fire\n- Inaccurate against units",
  "traits": {
   "en": [
    "+ Bonus damage vs buildings",
    "- Must be set up to fire",
    "- Inaccurate against units"
   ],
   "de": [
    "+ Bonusschaden gegen Gebäude",
    "- Muss vor dem Einsatz aufgebaut werden",
    "- Ungenau gegen Einheiten"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 140,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 80
  },
  "movement": 0.625,
  "costs": {
   "food": 0,
   "wood": 400,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 550,
   "popcap": 2,
   "time": 30
  },
  "weapons": [
   {
    "name": "Trebuchet",
    "type": "siege",
    "damage": 40,
    "speed": 11.375,
    "range": 16,
    "burst": false,
    "modifiers": [
     {
      "value": 350,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 200,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.625,
    "costs": {
     "food": 0,
     "wood": 400,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 550,
     "popcap": 2,
     "time": 30
    },
    "weapons": [
     {
      "name": "Trebuchet",
      "type": "siege",
      "damage": 40,
      "speed": 11.375,
      "range": 16,
      "burst": false,
      "modifiers": [
       {
        "value": 350,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 200,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 80
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "crossbowman",
  "name": "Crossbowman",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "by",
   "ch",
   "de",
   "en",
   "gol",
   "hl",
   "hr",
   "jin",
   "kt",
   "mac",
   "mo",
   "ot",
   "ru",
   "sco",
   "tug",
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/crossbowman-3.png",
  "description": "High damage ranged unit best against heavy targets.\n+ Anti-heavy specialist\n- Low health\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Anti-heavy specialist",
    "- Low health",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Spezialeinheit gegen schwere Einheiten",
    "- Niedrige Gesundheit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "crossbowman",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 80,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 22.5
  },
  "weapons": [
   {
    "name": "Crossbow",
    "type": "ranged",
    "damage": 11,
    "speed": 2.125,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 11,
      "speed": 2.125,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 14,
      "speed": 2.125,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "culverin",
  "name": "Culverin",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "hl",
   "hr",
   "od",
   "sco"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/culverin-4.png",
  "description": "Long-range mobile cannon with bonus vs buildings.\n+ Effective against Defenses\n+ Does not require setup to fire",
  "traits": {
   "en": [
    "+ Effective against Defenses",
    "+ Does not require setup to fire"
   ],
   "de": [
    "+ Effektiv gegen Verteidigungsanlagen",
    "+ Muss zum Abfeuern nicht erst aufgebaut werden"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 200,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.625,
  "costs": {
   "food": 0,
   "wood": 325,
   "gold": 550,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 875,
   "popcap": 3,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 40,
    "speed": 3.625,
    "range": 10.5,
    "burst": false,
    "modifiers": [
     {
      "value": 230,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 215,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 50,
      "property": "siegeAttack",
      "groups": [
       [
        "infantry"
       ]
      ]
     },
     {
      "value": 35,
      "property": "siegeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 200,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.625,
    "costs": {
     "food": 0,
     "wood": 325,
     "gold": 550,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 875,
     "popcap": 3,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 40,
      "speed": 3.625,
      "range": 10.5,
      "burst": false,
      "modifiers": [
       {
        "value": 230,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 215,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 50,
        "property": "siegeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       },
       {
        "value": 35,
        "property": "siegeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "daimyo",
  "name": "Daimyo",
  "unique": true,
  "civs": [
   "sen"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/daimyo-2.png",
  "description": "High health and damage melee cavalry that provides an aura that increases attack speed of nearby military units. Effective against melee units. Limited to one per Daimyo Estate built.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Konter durch Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 240,
  "armor": {
   "melee": 2,
   "ranged": 2
  },
  "movement": 1.625,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 110,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 250,
   "popcap": 1,
   "time": 25
  },
  "weapons": [
   {
    "name": "Katana",
    "type": "melee",
    "damage": 18,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 24,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 240,
    "armor": {
     "melee": 2,
     "ranged": 2
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 110,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 250,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Katana",
      "type": "melee",
      "damage": 18,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 24,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "demolition-ship",
  "name": "Demolition Ship",
  "unique": false,
  "civs": [
   "by",
   "en",
   "fr",
   "hl",
   "hr",
   "je",
   "kt",
   "ma",
   "mac",
   "od",
   "ot",
   "sco",
   "vik"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/demolition-ship-2.png",
  "description": "Small ship packed with explosives. Detonates when killed, damaging any units in the area.\n- Damage is reduced further from the explosion center\n- No weapons other than self-destruction",
  "traits": {
   "en": [
    "- Damage is reduced further from the explosion center",
    "- No weapons other than self-destruction"
   ],
   "de": [
    "- Schaden nimmt mit Entfernung vom Explosionszentrum ab",
    "- Keine Waffen außer Selbstzerstörung"
   ]
  },
  "displayClasses": [
   "Incendiary Ship"
  ],
  "classes": [
   "military",
   "naval_fireship",
   "naval_military",
   "naval_unit",
   "ship"
  ],
  "category": "marine",
  "hp": 145,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 2,
  "costs": {
   "food": 0,
   "wood": 80,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 2,
   "time": 15
  },
  "weapons": [
   {
    "name": "Incendiaries",
    "type": "siege",
    "damage": 95,
    "speed": 0.125,
    "range": 1,
    "burst": false,
    "modifiers": [
     {
      "value": 300,
      "property": "siegeAttack",
      "groups": [
       [
        "massive"
       ]
      ]
     },
     {
      "value": 300,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 145,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 2,
    "costs": {
     "food": 0,
     "wood": 80,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 15
    },
    "weapons": [
     {
      "name": "Incendiaries",
      "type": "siege",
      "damage": 95,
      "speed": 0.125,
      "range": 1,
      "burst": false,
      "modifiers": [
       {
        "value": 300,
        "property": "siegeAttack",
        "groups": [
         [
          "massive"
         ]
        ]
       },
       {
        "value": 300,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": true,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "dervish",
  "name": "Dervish",
  "unique": true,
  "civs": [
   "ay"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/dervish-2.png",
  "description": "Mounted Religious unit. Can pick up Relics, convert enemy units, and capture Sacred Sites.\n+ Uses a powerful Mass Heal ability to heal friendly units in an area.\n+ Gains increased Healing when carrying a relic.\n+ High speed.",
  "traits": {
   "en": [
    "+ Uses a powerful Mass Heal ability to heal friendly units in an area.",
    "+ Gains increased Healing when carrying a relic.",
    "+ High speed."
   ],
   "de": [
    "+ Verwendet eine mächtige Massenheilungsfähigkeit, um befreundete Einheiten in einem Gebiet zu heilen.",
    "+ Erhöht die Heilung, wenn sie eine Reliquie trägt.",
    "+ Hohe Geschwindigkeit."
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "camel",
   "cavalry",
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 120,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 60,
   "wood": 0,
   "gold": 140,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 200,
   "popcap": 1,
   "time": 40
  },
  "weapons": [],
  "ages": {
   "2": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 60,
     "wood": 0,
     "gold": 140,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 40
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "desert-raider",
  "name": "Desert Raider",
  "unique": true,
  "civs": [
   "ay",
   "by"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/desert-raider-2.png",
  "description": "Versatile Cavalry unit that can swap between ranged and melee attacks with a toggle.\n+ Effective against Light Infantry in Ranged Mode\n+ Effective against Cavalry in Melee Mode\n- High cost\n- Weak to Ranged units",
  "traits": {
   "en": [
    "+ Effective against Light Infantry in Ranged Mode",
    "+ Effective against Cavalry in Melee Mode",
    "- High cost",
    "- Weak to Ranged units"
   ],
   "de": [
    "+ Effektiv gegen leichte Infanterie im Fernkampfmodus",
    "+ Effektiv gegen Kavallerie im Nahkampfmodus",
    "- Hohe Kosten",
    "- Schwach gegen Fernkampfeinheiten"
   ]
  },
  "displayClasses": [
   "Light Ranged and Melee Camel"
  ],
  "classes": [
   "archer",
   "camel",
   "cavalry",
   "cavalry_archer",
   "military",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 120,
  "armor": {
   "melee": 5,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 80,
   "wood": 50,
   "gold": 50,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 180,
   "popcap": 1,
   "time": 30
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 13,
    "speed": 1.375,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 13,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   },
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 7,
    "speed": 1.25,
    "range": 4.5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 120,
    "armor": {
     "melee": 5,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 50,
     "gold": 50,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 180,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 13,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     },
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 7,
      "speed": 1.25,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 145,
    "armor": {
     "melee": 6,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 50,
     "gold": 50,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 180,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 15,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     },
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 9,
      "speed": 1.25,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 175,
    "armor": {
     "melee": 7,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 50,
     "gold": 50,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 180,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 19,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 19,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     },
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 11,
      "speed": 1.25,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "dhow",
  "name": "Dhow",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "de",
   "ot",
   "tug"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/dhow-2.png",
  "description": "Light war vessel armed with a crew of archers.\n+ Increased maneuverability and speed.\n+ Benefits from ranged damage Blacksmith technology",
  "traits": {
   "en": [
    "+ Increased maneuverability and speed.",
    "+ Benefits from ranged damage Blacksmith technology"
   ],
   "de": [
    "+ Erhöhte Manövrierfähigkeit und Geschwindigkeit",
    "+ Profitiert von Fernkampfschaden-Schmiedetechnologie"
   ]
  },
  "displayClasses": [
   "Archer Ship"
  ],
  "classes": [
   "archer_ship",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 300,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.75,
  "costs": {
   "food": 80,
   "wood": 150,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 230,
   "popcap": 3,
   "time": 25
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.5,
    "range": 6.5,
    "burst": false,
    "modifiers": [
     {
      "value": 18,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "fireship"
       ]
      ]
     }
    ],
    "burstCount": 5
   }
  ],
  "ages": {
   "2": {
    "hp": 300,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.75,
    "costs": {
     "food": 80,
     "wood": 150,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 3,
     "time": 25
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.5,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "fireship"
         ]
        ]
       }
      ],
      "burstCount": 5
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "donso",
  "name": "Donso",
  "unique": true,
  "civs": [
   "ma"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/donso-1.png",
  "description": "Infantry best used against mounted units. Periodically throws a javelin when attacking from ranged.\n+ Anti-cavalry specialist\n+ Additional damage against Elephants\n+ Comes with melee armor\n- Weak against heavy infantry\n- Countered by Archers and Longbowmen",
  "traits": {
   "en": [
    "+ Anti-cavalry specialist",
    "+ Additional damage against Elephants",
    "+ Comes with melee armor",
    "- Weak against heavy infantry"
   ],
   "de": [
    "+ Anti-Kavallerie-Spezialeinheit",
    "+ Zusätzlicher Schaden bei Elefanten",
    "+ Mit Nahkampfrüstung",
    "- Schwach gegen schwere Infanterieeinheiten"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 80,
  "armor": {
   "melee": 1,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 60,
   "wood": 30,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 90,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 7,
    "speed": 1.875,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 17,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   },
   {
    "name": "Javelin",
    "type": "ranged",
    "damage": 5,
    "speed": 0.75,
    "range": 6.5,
    "burst": true,
    "modifiers": [
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 80,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 7,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 17,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     },
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 5,
      "speed": 0.75,
      "range": 6.5,
      "burst": true,
      "modifiers": [
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 100,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 8,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 24,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     },
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 7,
      "speed": 0.75,
      "range": 6.5,
      "burst": true,
      "modifiers": [
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 120,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 23,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     },
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 8,
      "speed": 0.75,
      "range": 6.5,
      "burst": true,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 150,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.3,
    "costs": {
     "food": 60,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     },
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 10,
      "speed": 0.75,
      "range": 6.5,
      "burst": true,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "drakkar",
  "name": "Drakkar",
  "unique": true,
  "civs": [
   "vik"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/drakkar-2.png",
  "description": "Oared war vessel armed with a crew of axe throwers.\n+ Increased maneuverability\n+ Can slow enemy ships with nets",
  "traits": {
   "en": [
    "+ Increased maneuverability",
    "+ Can slow enemy ships with nets"
   ],
   "de": [
    "+ Verbesserte Manövrierfähigkeit",
    "+ Kann feindliche Schiffe mit Netzen verlangsamen"
   ]
  },
  "displayClasses": [
   "Dragon Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 500,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.5,
  "costs": {
   "food": 110,
   "wood": 200,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 340,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Throwing Axe",
    "type": "melee",
    "damage": 6,
    "speed": 4.875,
    "range": 5.25,
    "burst": false,
    "modifiers": [
     {
      "value": 7,
      "property": "meleeAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 2,
      "property": "meleeAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ],
    "burstCount": 2
   }
  ],
  "ages": {
   "2": {
    "hp": 500,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.5,
    "costs": {
     "food": 110,
     "wood": 200,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Throwing Axe",
      "type": "melee",
      "damage": 6,
      "speed": 4.875,
      "range": 5.25,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "meleeAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 2,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ],
      "burstCount": 2
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "dromon",
  "name": "Dromon",
  "unique": true,
  "civs": [
   "by",
   "mac"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/dromon-2.png",
  "description": "Military ship equipped a flamethrower that can be upgraded to use Greek Fire.\n+ Strong against Arrow Ships\n- Low weapon range\n- Countered by Demolition Ships",
  "traits": {
   "en": [
    "+ Strong against Arrow Ships",
    "- Low weapon range",
    "- Countered by Demolition Ships"
   ],
   "de": [
    "+ Stark gegen Pfeilschiffe",
    "- Geringe Waffenreichweite",
    "- Konter: Brander"
   ]
  },
  "displayClasses": [
   "Massive Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 500,
  "armor": {
   "melee": 0,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 100,
   "wood": 200,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 360,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Greek Fire",
    "type": "siege",
    "damage": 7,
    "speed": 3,
    "range": 4,
    "burst": false,
    "modifiers": [
     {
      "value": 8,
      "property": "siegeAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 3,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "fireship"
       ]
      ]
     }
    ],
    "burstCount": 6
   }
  ],
  "ages": {
   "2": {
    "hp": 500,
    "armor": {
     "melee": 0,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 100,
     "wood": 200,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 360,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Greek Fire",
      "type": "siege",
      "damage": 7,
      "speed": 3,
      "range": 4,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "siegeAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 3,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "fireship"
         ]
        ]
       }
      ],
      "burstCount": 6
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "earls-guard",
  "name": "Earl's Guard",
  "unique": true,
  "civs": [
   "hl"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/earls-guard-1.png",
  "description": "Tough infantry with good damage. Periodically throws Daggers at nearby enemies.\n+ High armor\n- Slow movement\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ High armor",
    "- Slow movement",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Hohe Rüstung",
    "- Langsame Bewegung",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 155,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.25,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 110,
   "popcap": 1,
   "time": 20.5
  },
  "weapons": [
   {
    "name": "War Hammer",
    "type": "melee",
    "damage": 12,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Dagger",
    "type": "ranged",
    "damage": 16,
    "speed": 1.25,
    "range": 6.5,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 155,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.25,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "War Hammer",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Dagger",
      "type": "ranged",
      "damage": 16,
      "speed": 1.25,
      "range": 6.5,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 180,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "War Hammer",
      "type": "melee",
      "damage": 14,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Dagger",
      "type": "ranged",
      "damage": 21,
      "speed": 1.25,
      "range": 6.5,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "demilancer",
  "name": "Elite Demilancer",
  "unique": true,
  "civs": [
   "hl"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/demilancer-3.png",
  "description": "Unique heavy cavalry with moderate damage and durability. Effective frontline unit.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 150,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 9,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 14,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 150,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 9,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 14,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 190,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 14,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 21,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "eruptor",
  "name": "Eruptor",
  "unique": true,
  "civs": [
   "jin"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/eruptor-4.png",
  "description": "Expensive mid-range gunpowder infantry that deals high single target damage.",
  "traits": {
   "en": [],
   "de": []
  },
  "displayClasses": [
   "Medium Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 155,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 270,
   "popcap": 1,
   "time": 40
  },
  "weapons": [
   {
    "name": "Eruptor",
    "type": "ranged",
    "damage": 42,
    "speed": 2.125,
    "range": 3.5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 155,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 270,
     "popcap": 1,
     "time": 40
    },
    "weapons": [
     {
      "name": "Eruptor",
      "type": "ranged",
      "damage": 42,
      "speed": 2.125,
      "range": 3.5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "explosive-dhow",
  "name": "Explosive Dhow",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "de",
   "tug"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/explosive-dhow-2.png",
  "description": "Small ship packed with explosives. Detonates when killed, damaging any units in the area.\n- Damage is reduced further from the explosion center\n- No weapons other than self-destruction",
  "traits": {
   "en": [
    "- Damage is reduced further from the explosion center",
    "- No weapons other than self-destruction"
   ],
   "de": [
    "- Schaden nimmt mit Entfernung vom Explosionszentrum ab",
    "- Keine Waffen außer Selbstzerstörung"
   ]
  },
  "displayClasses": [
   "Incendiary Ship"
  ],
  "classes": [
   "military",
   "naval_fireship",
   "naval_military",
   "naval_unit",
   "ship"
  ],
  "category": "marine",
  "hp": 145,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 2,
  "costs": {
   "food": 0,
   "wood": 80,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 2,
   "time": 15
  },
  "weapons": [
   {
    "name": "Incendiaries",
    "type": "siege",
    "damage": 95,
    "speed": 0.125,
    "range": 1,
    "burst": false,
    "modifiers": [
     {
      "value": 300,
      "property": "siegeAttack",
      "groups": [
       [
        "massive"
       ]
      ]
     },
     {
      "value": 300,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 145,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 2,
    "costs": {
     "food": 0,
     "wood": 80,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 15
    },
    "weapons": [
     {
      "name": "Incendiaries",
      "type": "siege",
      "damage": 95,
      "speed": 0.125,
      "range": 1,
      "burst": false,
      "modifiers": [
       {
        "value": 300,
        "property": "siegeAttack",
        "groups": [
         [
          "massive"
         ]
        ]
       },
       {
        "value": 300,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": true,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "explosive-junk",
  "name": "Explosive Junk",
  "unique": false,
  "civs": [
   "ch",
   "gol",
   "ja",
   "jin",
   "mo",
   "sen",
   "zx"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/explosive-junk-2.png",
  "description": "Small ship packed with explosives. Detonates when killed, damaging any units in the area.\n- Damage is reduced further from the explosion center\n- No weapons other than self-destruction",
  "traits": {
   "en": [
    "- Damage is reduced further from the explosion center",
    "- No weapons other than self-destruction"
   ],
   "de": [
    "- Schaden nimmt mit Entfernung vom Explosionszentrum ab",
    "- Keine Waffen außer Selbstzerstörung"
   ]
  },
  "displayClasses": [
   "Incendiary Ship"
  ],
  "classes": [
   "military",
   "naval_fireship",
   "naval_military",
   "naval_unit",
   "ship"
  ],
  "category": "marine",
  "hp": 145,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 2,
  "costs": {
   "food": 0,
   "wood": 80,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 2,
   "time": 15
  },
  "weapons": [
   {
    "name": "Incendiaries",
    "type": "siege",
    "damage": 95,
    "speed": 0.125,
    "range": 1,
    "burst": false,
    "modifiers": [
     {
      "value": 300,
      "property": "siegeAttack",
      "groups": [
       [
        "massive"
       ]
      ]
     },
     {
      "value": 300,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 145,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 2,
    "costs": {
     "food": 0,
     "wood": 80,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 15
    },
    "weapons": [
     {
      "name": "Incendiaries",
      "type": "siege",
      "damage": 95,
      "speed": 0.125,
      "range": 1,
      "burst": false,
      "modifiers": [
       {
        "value": 300,
        "property": "siegeAttack",
        "groups": [
         [
          "massive"
         ]
        ]
       },
       {
        "value": 300,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": true,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "fire-lancer",
  "name": "Fire Lancer",
  "unique": true,
  "civs": [
   "ch"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/fire-lancer-3.png",
  "description": "Cavalry wielding explosive-tipped lances.\n+ Charge deals area damage\n+ Effective at raiding buildings and siege engines\n+ Good ranged armor\n- Weak in melee combat\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ Charge deals area damage",
    "+ Effective at raiding buildings and siege engines",
    "+ Good ranged armor",
    "- Weak in melee combat"
   ],
   "de": [
    "+ Sturmangriff verursacht Flächenschaden",
    "+ Effektiv beim Plündern von Gebäuden und Belagerungsmaschinen",
    "+ Gute Fernkampfrüstung",
    "- Schwach im Nahkampf"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military"
  ],
  "category": "kavallerie",
  "hp": 155,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.625,
  "costs": {
   "food": 120,
   "wood": 20,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 1,
   "time": 22.5
  },
  "weapons": [
   {
    "name": "Fire Lance",
    "type": "melee",
    "damage": 13,
    "speed": 1.625,
    "range": 0.375,
    "burst": false,
    "modifiers": [
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   },
   {
    "name": "Charge",
    "type": "melee",
    "damage": 15,
    "speed": 0.5,
    "range": 1.0375,
    "burst": true,
    "modifiers": [
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 155,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.625,
    "costs": {
     "food": 120,
     "wood": 20,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Fire Lance",
      "type": "melee",
      "damage": 13,
      "speed": 1.625,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     },
     {
      "name": "Charge",
      "type": "melee",
      "damage": 15,
      "speed": 0.5,
      "range": 1.0375,
      "burst": true,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 180,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 120,
     "wood": 20,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Fire Lance",
      "type": "melee",
      "damage": 16,
      "speed": 1.625,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     },
     {
      "name": "Charge",
      "type": "melee",
      "damage": 17,
      "speed": 0.5,
      "range": 1.0375,
      "burst": true,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "fishing-boat",
  "name": "Fishing Boat",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "by",
   "ch",
   "de",
   "en",
   "fr",
   "gol",
   "hl",
   "hr",
   "ja",
   "je",
   "jin",
   "kt",
   "ma",
   "mac",
   "mo",
   "od",
   "ot",
   "sco",
   "sen",
   "tug",
   "zx"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/fishing-boat-2.png",
  "description": "Small boat that gathers Food from either Deep Water Fish or Shoreline Fish. Drops off gathered resources at the Dock.\n+ Can repair\n- No combat",
  "traits": {
   "en": [
    "+ Can repair",
    "- No combat"
   ],
   "de": [
    "+ Kann reparieren",
    "- Keine Kampffähigkeiten"
   ]
  },
  "displayClasses": [
   "Worker",
   "Ship"
  ],
  "classes": [
   "naval_unit",
   "ship",
   "worker",
   "ranged",
   "military"
  ],
  "category": "marine",
  "hp": 100,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.5,
  "costs": {
   "food": 0,
   "wood": 75,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 75,
   "popcap": 1,
   "time": 30
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 4,
    "speed": 1.875,
    "range": 4,
    "burst": false,
    "modifiers": [
     {
      "value": 1,
      "property": "rangedAttack",
      "groups": [
       [
        "ship"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 0,
     "wood": 75,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 75,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   },
   "2": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 0,
     "wood": 75,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 75,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 4,
      "speed": 1.875,
      "range": 4,
      "burst": false,
      "modifiers": [
       {
        "value": 1,
        "property": "rangedAttack",
        "groups": [
         [
          "ship"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "freeborn-warrior",
  "name": "Freeborn Warrior",
  "unique": true,
  "civs": [
   "ma"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/freeborn-warrior-3.png",
  "description": "Infantry with high ranged armor and bonus against ranged.\n+ Strong against ranged units\n-weak against heavy melee units",
  "traits": {
   "en": [
    "+ Strong against ranged units"
   ],
   "de": [
    "+ Stark gegen Fernkampfeinheiten",
    "- Schwach gegen schwere Nahkampfeinheiten"
   ]
  },
  "displayClasses": [
   "Melee Infantry"
  ],
  "classes": [
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 175,
  "armor": {
   "melee": 0,
   "ranged": 5
  },
  "movement": 1.375,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 35,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 115,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Khanda",
    "type": "melee",
    "damage": 9,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 175,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.375,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 35,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 9,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 205,
    "armor": {
     "melee": 0,
     "ranged": 8
    },
    "movement": 1.375,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 35,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "galleass",
  "name": "Galleass",
  "unique": true,
  "civs": [
   "fr",
   "je"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/galleass-3.png",
  "description": "Large oared vessel with a powerful forward mounted bombard.\n+ Long Range\n+ Anti-structure specialist",
  "traits": {
   "en": [
    "+ Long Range",
    "+ Anti-structure specialist"
   ],
   "de": [
    "+ Hohe Reichweite",
    "+ Effektiv gegen Gebäude"
   ]
  },
  "displayClasses": [
   "Gunpowder Ship",
   "Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship",
   "gunpowder"
  ],
  "category": "marine",
  "hp": 700,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1,
  "costs": {
   "food": 0,
   "wood": 360,
   "gold": 300,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 660,
   "popcap": 5,
   "time": 50
  },
  "weapons": [
   {
    "name": "Bombard",
    "type": "ranged",
    "damage": 130,
    "speed": 5.125,
    "range": 8,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 700,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1,
    "costs": {
     "food": 0,
     "wood": 360,
     "gold": 300,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 660,
     "popcap": 5,
     "time": 50
    },
    "weapons": [
     {
      "name": "Bombard",
      "type": "ranged",
      "damage": 130,
      "speed": 5.125,
      "range": 8,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "galley",
  "name": "Galley",
  "unique": false,
  "civs": [
   "by",
   "en",
   "fr",
   "hl",
   "hr",
   "je",
   "kt",
   "mac",
   "od",
   "sco"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/galley-2.png",
  "description": "Oared war vessel armed with a crew of archers.\n+ Increased maneuverability\n+ Benefits from ranged damage Blacksmith technology",
  "traits": {
   "en": [
    "+ Increased maneuverability",
    "+ Benefits from ranged damage Blacksmith technology"
   ],
   "de": [
    "+ Erhöhte Manövrierfähigkeit",
    "+ Profitiert von Fernkampfschaden-Schmiedetechnologie"
   ]
  },
  "displayClasses": [
   "Archer Ship"
  ],
  "classes": [
   "archer_ship",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 300,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.75,
  "costs": {
   "food": 80,
   "wood": 150,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 230,
   "popcap": 3,
   "time": 25
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.5,
    "range": 6.5,
    "burst": false,
    "modifiers": [
     {
      "value": 18,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "fireship"
       ]
      ]
     }
    ],
    "burstCount": 5
   }
  ],
  "ages": {
   "2": {
    "hp": 300,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.75,
    "costs": {
     "food": 80,
     "wood": 150,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 3,
     "time": 25
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.5,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "fireship"
         ]
        ]
       }
      ],
      "burstCount": 5
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gallowglass",
  "name": "Gallowglass",
  "unique": true,
  "civs": [
   "sco"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/gallowglass-3.png",
  "description": "Heavy melee infantry equipped with a two-handed claymore, effective in mixed armies.\n+ Melee attack deals area damage\n+ Braces for cavalry charges\n- Slow attack speed\n- Countered by Crossbows, Knights",
  "traits": {
   "en": [
    "+ Melee attack deals area damage",
    "+ Braces for cavalry charges",
    "- Slow attack speed",
    "- Countered by Crossbows, Knights"
   ],
   "de": [
    "+ Nahkampfangriff verursacht Flächenschaden",
    "+ Hält Kavallerie-Sturmangriffen stand",
    "- Langsame Angriffsgeschwindigkeit",
    "- Konter: Armbrüste, Ritter"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry",
   "Highland Warrior"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 180,
  "armor": {
   "melee": 3,
   "ranged": 2
  },
  "movement": 1.125,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 220,
   "popcap": 1,
   "time": 28
  },
  "weapons": [
   {
    "name": "Claymore",
    "type": "melee",
    "damage": 19,
    "speed": 1.625,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 180,
    "armor": {
     "melee": 3,
     "ranged": 2
    },
    "movement": 1.125,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 1,
     "time": 28
    },
    "weapons": [
     {
      "name": "Claymore",
      "type": "melee",
      "damage": 19,
      "speed": 1.625,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 210,
    "armor": {
     "melee": 4,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 1,
     "time": 28
    },
    "weapons": [
     {
      "name": "Claymore",
      "type": "melee",
      "damage": 23,
      "speed": 1.625,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": true,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "genitour",
  "name": "Genitour",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/genitour-3.png",
  "description": "Highly mobile ranged cavalry that throws javelins.\n+ High mobility\n+ Exceptional versus ranged units\n+ High ranged armor\n- Weak versus Melee",
  "traits": {
   "en": [
    "+ High mobility",
    "+ Exceptional versus ranged units",
    "+ High ranged armor",
    "- Weak versus Melee"
   ],
   "de": [
    "+ Große Mobilität",
    "+ Höchste Effektivität im Kampf gegen Fernangriffe",
    "+ Starke Fernkampfrüstung",
    "- Schwach im Nahkampf"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 105,
  "armor": {
   "melee": 0,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 60,
   "wood": 60,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 22.5
  },
  "weapons": [
   {
    "name": "Javelin",
    "type": "ranged",
    "damage": 6,
    "speed": 1.625,
    "range": 6.5,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 105,
    "armor": {
     "melee": 0,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 60,
     "wood": 60,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 6,
      "speed": 1.625,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 125,
    "armor": {
     "melee": 0,
     "ranged": 7
    },
    "movement": 1.625,
    "costs": {
     "food": 60,
     "wood": 60,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 8,
      "speed": 1.625,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 14,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "genoese-crossbowman",
  "name": "Genoese Crossbowman",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/genoese-crossbowman-3.png",
  "description": "High damage ranged unit effective against Melee Infantry.\n+ High damage\n- Low health\n- Countered by Horseman",
  "traits": {
   "en": [
    "+ High damage",
    "- Low health",
    "- Countered by Horseman"
   ],
   "de": [
    "+ Hoher Schaden",
    "- Geringe Gesundheit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "crossbowman",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 110,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.06,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 90,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 170,
   "popcap": 1,
   "time": 26
  },
  "weapons": [
   {
    "name": "Crossbow",
    "type": "ranged",
    "damage": 21,
    "speed": 2.625,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 9,
      "property": "rangedAttack",
      "groups": [
       [
        "melee",
        "infantry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.06,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 90,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 170,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 21,
      "speed": 2.625,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.06,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 90,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 170,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 23,
      "speed": 2.625,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "ghazi-raider",
  "name": "Ghazi Raider",
  "unique": true,
  "civs": [
   "de"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/ghazi-raider-2.png",
  "description": "Fast cavalry effective at raiding, flanking, and countering ranged units.\n+ High movement speed\n+ Increased effectiveness against heavy units\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ High movement speed",
    "+ Increased effectiveness against heavy units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Erhöhte Effektivität gegen schwere Einheiten",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 135,
  "armor": {
   "melee": 0,
   "ranged": 2
  },
  "movement": 1.875,
  "costs": {
   "food": 110,
   "wood": 30,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 140,
   "popcap": 1,
   "time": 25
  },
  "weapons": [
   {
    "name": "Mace",
    "type": "melee",
    "damage": 12,
    "speed": 2,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 12,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 2,
      "property": "meleeAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     },
     {
      "value": 9,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 135,
    "armor": {
     "melee": 0,
     "ranged": 2
    },
    "movement": 1.875,
    "costs": {
     "food": 110,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 12,
      "speed": 2,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 2,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       },
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 170,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.875,
    "costs": {
     "food": 110,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 15,
      "speed": 2,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       },
       {
        "value": 11,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 200,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.875,
    "costs": {
     "food": 110,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 18,
      "speed": 2,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       },
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "ghulam",
  "name": "Ghulam",
  "unique": true,
  "civs": [
   "ab",
   "ay",
   "by"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/ghulam-3.png",
  "description": "Tough infantry that deal two attacks in rapid succession.\n+ High armor\n+ Higher attack damage on charge\n- Lower base attack damage than a Man-at-Arms\n- Slow movement\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ High armor",
    "+ Higher attack damage on charge",
    "- Lower base attack damage than a Man-at-Arms",
    "- Slow movement"
   ],
   "de": [
    "+ Hoher Rüstungswert",
    "+ Höherer Angriffsschaden bei Sturmangriff",
    "- Geringerer Basisangriffsschaden als ein Waffenknecht",
    "- Langsame Bewegung"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 195,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.1875,
  "costs": {
   "food": 110,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 140,
   "popcap": 1,
   "time": 25
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 10,
    "speed": 1.125,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 195,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.1875,
    "costs": {
     "food": 110,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 10,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 225,
    "armor": {
     "melee": 5,
     "ranged": 6
    },
    "movement": 1.1875,
    "costs": {
     "food": 110,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 12,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gilded-archer",
  "name": "Gilded Archer",
  "unique": true,
  "civs": [
   "od"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/gilded-archer-2.png",
  "description": "Ranged infantry with good damage vs. unarmored targets and increased fire rate and longer weapon range than standard Archers.\n+ Increased weapon range\n+ Faster attack speed\n- Weak against armored targets\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Increased weapon range",
    "+ Faster attack speed",
    "- Weak against armored targets",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Erhöhte Waffenreichweite",
    "+ Schnellere Angriffsgeschwindigkeit",
    "- Schwach gegen gepanzerte Ziele",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "archer",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 125,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 60,
   "wood": 100,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 2,
   "time": 18
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1,
    "range": 5.5,
    "burst": false,
    "modifiers": [
     {
      "value": 6,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 6,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 125,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 100,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 18
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 145,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 100,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 18
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 8,
      "speed": 1,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 160,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 100,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 18
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 10,
      "speed": 1,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gilded-crossbowman",
  "name": "Gilded Crossbowman",
  "unique": true,
  "civs": [
   "od"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/gilded-crossbowman-3.png",
  "description": "Crossbowmen with increased range and exceptionally high damage against heavy units.\n+ Anti-heavy specialist\n+ Long range\n- Low health\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Anti-heavy specialist",
    "+ Long range",
    "- Low health",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Spezialeinheit gegen schwere Einheiten",
    "+ Hohe Reichweite",
    "- Geringe Gesundheit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "crossbowman",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 140,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 160,
   "wood": 0,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 2,
   "time": 27
  },
  "weapons": [
   {
    "name": "Crossbow",
    "type": "ranged",
    "damage": 15,
    "speed": 1.75,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 19,
      "property": "rangedAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 160,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 2,
     "time": 27
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 15,
      "speed": 1.75,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 19,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 170,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 160,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 2,
     "time": 27
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 18,
      "speed": 1.75,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 21,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gilded-handcannoneer",
  "name": "Gilded Handcannoneer",
  "unique": true,
  "civs": [
   "od"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/gilded-handcannoneer-4.png",
  "description": "More powerful all-purpose ranged infantry with increased attack speed.\n+ High damage\n+ Increased attack speed\n- High cost\n- Slow movement speed\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High damage",
    "+ Increased attack speed",
    "- High cost",
    "- Slow movement speed"
   ],
   "de": [
    "+ Hoher Schaden",
    "+ Erhöhte Angriffsgeschwindigkeit",
    "- Hohe Kosten",
    "- Langsame Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Medium Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 250,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 240,
   "wood": 0,
   "gold": 240,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 480,
   "popcap": 2,
   "time": 35
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 41,
    "speed": 1.125,
    "range": 4.5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 250,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 240,
     "wood": 0,
     "gold": 240,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 480,
     "popcap": 2,
     "time": 35
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 41,
      "speed": 1.125,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gilded-horseman",
  "name": "Gilded Horseman",
  "unique": true,
  "civs": [
   "od"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/gilded-horseman-2.png",
  "description": "Fast cavalry effective at raiding, flanking, and countering ranged units.\n+ High movement speed\n- Weak against melee units\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ High movement speed",
    "- Weak against melee units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Schwach gegen Nahkampfeinheiten",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 250,
  "armor": {
   "melee": 0,
   "ranged": 2
  },
  "movement": 1.875,
  "costs": {
   "food": 200,
   "wood": 40,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 2,
   "time": 27
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 15,
    "speed": 1.75,
    "range": 0.375,
    "burst": false,
    "modifiers": [
     {
      "value": 15,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 15,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 250,
    "armor": {
     "melee": 0,
     "ranged": 2
    },
    "movement": 1.875,
    "costs": {
     "food": 200,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 2,
     "time": 27
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 15,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 310,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.875,
    "costs": {
     "food": 200,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 2,
     "time": 27
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 18,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 18,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 360,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.875,
    "costs": {
     "food": 200,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 2,
     "time": 27
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 20,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gilded-knight",
  "name": "Gilded Knight",
  "unique": true,
  "civs": [
   "od"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/gilded-knight-3.png",
  "description": "Expensive cavalry with a powerful charge.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 400,
  "armor": {
   "melee": 5,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 280,
   "wood": 0,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 480,
   "popcap": 2,
   "time": 42
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 36,
    "speed": 1.25,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 45,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 400,
    "armor": {
     "melee": 5,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 280,
     "wood": 0,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 480,
     "popcap": 2,
     "time": 42
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 36,
      "speed": 1.25,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 45,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 460,
    "armor": {
     "melee": 7,
     "ranged": 6
    },
    "movement": 1.625,
    "costs": {
     "food": 280,
     "wood": 0,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 480,
     "popcap": 2,
     "time": 42
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 42,
      "speed": 1.25,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 57,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gilded-landsknecht",
  "name": "Gilded Landsknecht",
  "unique": true,
  "civs": [
   "od"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/gilded-landsknecht-3.png",
  "description": "Brave unarmored infantry with an enormous two-handed sword, effective in mixed armies.\n+ Melee attack deals area damage\n- Low health\n- Countered by Archers",
  "traits": {
   "en": [
    "+ Melee attack deals area damage",
    "- Low health",
    "- Countered by Archers"
   ],
   "de": [
    "+ Nahkampfangriffe verursachen Flächenschaden",
    "- Niedrige Gesundheit",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "armored",
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 185,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 100,
   "wood": 0,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 300,
   "popcap": 2,
   "time": 27
  },
  "weapons": [
   {
    "name": "Zweihander",
    "type": "melee",
    "damage": 21,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 185,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 100,
     "wood": 0,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 300,
     "popcap": 2,
     "time": 27
    },
    "weapons": [
     {
      "name": "Zweihander",
      "type": "melee",
      "damage": 21,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 225,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 100,
     "wood": 0,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 300,
     "popcap": 2,
     "time": 27
    },
    "weapons": [
     {
      "name": "Zweihander",
      "type": "melee",
      "damage": 25,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": true,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gilded-man-at-arms",
  "name": "Gilded Man-at-Arms",
  "unique": true,
  "civs": [
   "od"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/gilded-man-at-arms-2.png",
  "description": "Tough infantry with good damage.\n+ High armor\n- Slow movement\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ High armor",
    "- Slow movement",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Hoher Rüstungswert",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 220,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.125,
  "costs": {
   "food": 180,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 220,
   "popcap": 2,
   "time": 25
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 14,
    "speed": 1.125,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 220,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 180,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 2,
     "time": 25
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 14,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 290,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.125,
    "costs": {
     "food": 180,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 2,
     "time": 25
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 17,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 340,
    "armor": {
     "melee": 5,
     "ranged": 6
    },
    "movement": 1.125,
    "costs": {
     "food": 180,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 2,
     "time": 25
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 21,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "gilded-spearman",
  "name": "Gilded Spearman",
  "unique": true,
  "civs": [
   "od"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/gilded-spearman-1.png",
  "description": "Infantry best used against mounted units.\n+ Anti-cavalry specialist\n+ Additional damage against Elephants\n- Weak against heavy infantry\n- Countered by Archers",
  "traits": {
   "en": [
    "+ Anti-cavalry specialist",
    "+ Additional damage against Elephants",
    "- Weak against heavy infantry",
    "- Countered by Archers"
   ],
   "de": [
    "+ Anti-Kavallerie-Spezialeinheit",
    "+ Zusätzlicher Schaden bei Elefanten",
    "- Schwach gegen schwere Infanterie",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military",
   "spearman"
  ],
  "category": "infanterie",
  "hp": 160,
  "armor": {
   "melee": 1,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 120,
   "wood": 40,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 2,
   "time": 18
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 10,
    "speed": 1.875,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 34,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 6,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 160,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 120,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 18
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 10,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 180,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 120,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 18
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 12,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 40,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 24,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 220,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 120,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 18
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 14,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 46,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 280,
    "armor": {
     "melee": 1,
     "ranged": 0
    },
    "movement": 1.3,
    "costs": {
     "food": 120,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 18
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 18,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 56,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 12,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "grand-galley",
  "name": "Grand Galley",
  "unique": true,
  "civs": [
   "ot"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/grand-galley-3.png",
  "description": "Large oared vessel which can be upgraded into a naval Military School.\n+ Large hold which can be garrisoned by any unit once upgraded into a Military School\n+ Very long range\n- Lower damage",
  "traits": {
   "en": [
    "+ Large hold which can be garrisoned by any unit once upgraded into a Military School",
    "+ Very long range",
    "- Lower damage"
   ],
   "de": [
    "+ Großer Laderaum, in dem beliebige Einheiten einquartiert werden können",
    "+ Sehr hohe Reichweite",
    "- Geringerer Schaden"
   ]
  },
  "displayClasses": [
   "Gunpowder Ship"
  ],
  "classes": [
   "gunpowder",
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 750,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1,
  "costs": {
   "food": 135,
   "wood": 360,
   "gold": 300,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 795,
   "popcap": 5,
   "time": 50
  },
  "weapons": [
   {
    "name": "Bombard",
    "type": "siege",
    "damage": 35,
    "speed": 4,
    "range": 9.5,
    "burst": false,
    "modifiers": [],
    "burstCount": 3
   }
  ],
  "ages": {
   "3": {
    "hp": 750,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1,
    "costs": {
     "food": 135,
     "wood": 360,
     "gold": 300,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 795,
     "popcap": 5,
     "time": 50
    },
    "weapons": [
     {
      "name": "Bombard",
      "type": "siege",
      "damage": 35,
      "speed": 4,
      "range": 9.5,
      "burst": false,
      "modifiers": [],
      "burstCount": 3
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "great-bombard",
  "name": "Great Bombard",
  "unique": true,
  "civs": [
   "ot"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/great-bombard-4.png",
  "description": "Largest cannon that can be fielded. Excellent against buildings or groups of targets.\n+ High damage\n+ Area damage\n+ Long Range\n- Must be set up to fire",
  "traits": {
   "en": [
    "+ High damage",
    "+ Area damage",
    "+ Long Range",
    "- Must be set up to fire"
   ],
   "de": [
    "+ Hoher Schaden",
    "+ Flächenschaden",
    "+ Hohe Reichweite",
    "- Muss vor dem Einsatz aufgebaut werden"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 250,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.75,
  "costs": {
   "food": 0,
   "wood": 450,
   "gold": 800,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 1250,
   "popcap": 4,
   "time": 60
  },
  "weapons": [
   {
    "name": "Great Bombard",
    "type": "siege",
    "damage": 70,
    "speed": 7,
    "range": 11,
    "burst": false,
    "modifiers": [
     {
      "value": 525,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 580,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 125,
      "property": "siegeAttack",
      "groups": [
       [
        "infantry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 250,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 450,
     "gold": 800,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 1250,
     "popcap": 4,
     "time": 60
    },
    "weapons": [
     {
      "name": "Great Bombard",
      "type": "siege",
      "damage": 70,
      "speed": 7,
      "range": 11,
      "burst": false,
      "modifiers": [
       {
        "value": 525,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 580,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 125,
        "property": "siegeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "grenadier",
  "name": "Grenadier",
  "unique": false,
  "civs": [
   "by",
   "ch",
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/grenadier-4.png",
  "description": "Advanced ranged infantry with thrown explosive canisters that deal damage in a small area.\n+ Deals area damage\n- Low single target damage\n- Slow movement speed\n\nMercenary that can be purchased per 2 units for a total of 480 Olive Oil.\n\nRequires the Silk Road Mercenary Contract.",
  "traits": {
   "en": [
    "+ Deals area damage",
    "- Low single target damage",
    "- Slow movement speed"
   ],
   "de": [
    "+ Verursacht Flächenschaden",
    "- Niedriger Schaden bei einem Ziel",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Light Ranged Gunpowder Infantry",
   "Ranged Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 110,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 100,
   "wood": 60,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 220,
   "popcap": 1,
   "time": 30
  },
  "weapons": [
   {
    "name": "Grenade",
    "type": "siege",
    "damage": 11,
    "speed": 1.625,
    "range": 3.5,
    "burst": false,
    "modifiers": [
     {
      "value": 15,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 100,
     "wood": 60,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Grenade",
      "type": "siege",
      "damage": 11,
      "speed": 1.625,
      "range": 3.5,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 150,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 100,
     "wood": 60,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Grenade",
      "type": "siege",
      "damage": 13,
      "speed": 1.625,
      "range": 3.5,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "handcannon-ashigaru",
  "name": "Handcannon Ashigaru",
  "unique": false,
  "civs": [
   "ja"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/handcannon-ashigaru-4.png",
  "description": "Powerful all-purpose ranged infantry.\n+ High damage\n- High cost\n- Slow movement speed\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High damage",
    "- High cost",
    "- Slow movement speed",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hoher Schaden",
    "- Hohe Kosten",
    "- Niedrige Bewegungsgeschwindigkeit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Medium Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 130,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 120,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 38,
    "speed": 2.125,
    "range": 4,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 130,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 120,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 38,
      "speed": 2.125,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "handcannoneer",
  "name": "Handcannoneer",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "by",
   "ch",
   "de",
   "en",
   "fr",
   "gol",
   "hl",
   "hr",
   "je",
   "mac",
   "mo",
   "tug",
   "vik"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/handcannoneer-4.png",
  "description": "Powerful all-purpose ranged infantry.\n+ High damage\n- High cost\n- Slow movement speed\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High damage",
    "- High cost",
    "- Slow movement speed",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hoher Schaden",
    "- Hohe Kosten",
    "- Niedrige Bewegungsgeschwindigkeit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Medium Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 100,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 120,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 26,
    "speed": 2.125,
    "range": 4,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 120,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 26,
      "speed": 2.125,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 130,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 120,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 38,
      "speed": 2.125,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "healer-elephant",
  "name": "Healer Elephant",
  "unique": true,
  "civs": [
   "tug"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/healer-elephant-2.png",
  "description": "Support elephant with two mounted Imams that individually heal allied units. Gains additional damage from nearby melee infantry and captures Sacred Sites.\n+ High health and armor\n- Slow movement speed\n- Countered by Spearman & Crossbowmen",
  "traits": {
   "en": [
    "+ High health and armor",
    "- Slow movement speed",
    "- Countered by Spearman & Crossbowmen"
   ],
   "de": [
    "+ Hohe Gesundheit und Rüstung",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry",
   "Elephant"
  ],
  "classes": [
   "armored",
   "cavalry",
   "elephant",
   "heavy",
   "melee",
   "military",
   "war_elephant"
  ],
  "category": "support",
  "hp": 400,
  "armor": {
   "melee": 3,
   "ranged": 1
  },
  "movement": 1,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 220,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 340,
   "popcap": 3,
   "time": 40
  },
  "weapons": [
   {
    "name": "Tusks",
    "type": "melee",
    "damage": 15,
    "speed": 3,
    "range": 0.75,
    "burst": false,
    "modifiers": [
     {
      "value": 15,
      "property": "meleeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 400,
    "armor": {
     "melee": 3,
     "ranged": 1
    },
    "movement": 1,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 220,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 40
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 15,
      "speed": 3,
      "range": 0.75,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 500,
    "armor": {
     "melee": 5,
     "ranged": 4
    },
    "movement": 1,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 220,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 40
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 15,
      "speed": 3,
      "range": 0.75,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "heavy-spearman",
  "name": "Heavy Spearman",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/heavy-spearman-3.png",
  "description": "Heavy Infantry excellent against mounted units.\n+ Stronger when close to Fortresses\n+ Anti-cavalry specialist\n+ High armor\n+ Has a stronger spearwall\n- Countered by Crossbowmen",
  "traits": {
   "en": [
    "+ Stronger when close to Fortresses",
    "+ Anti-cavalry specialist",
    "+ High armor",
    "+ Has a stronger spearwall"
   ],
   "de": [
    "+ Stärker in der Nähe von Festungen",
    "+ Spezialisten für den Kampf gegen Kavallerie",
    "+ Starke Rüstung",
    "+ Verfügt über einen stärkeren Speerwall"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military",
   "spearman"
  ],
  "category": "infanterie",
  "hp": 140,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.125,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 110,
   "popcap": 1,
   "time": 19
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 11,
    "speed": 1.875,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 25,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 8,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 28,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 140,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 19
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 25,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 180,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 19
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 13,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 30,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "highland-archer",
  "name": "Highland Archer",
  "unique": true,
  "civs": [
   "sco"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/highland-archer-2.png",
  "description": "Ranged infantry with reduced weapon range for extra damage. Great vs. unarmored targets.\n+ Damage\n+ High rate of fire\n- Weapon range\n- Weak against high ranged armor targets\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Damage",
    "+ High rate of fire",
    "- Weapon range",
    "- Weak against high ranged armor targets"
   ],
   "de": [
    "+ Schaden",
    "+ Hohe Feuerrate",
    "- Waffenreichweite",
    "- Schwach gegen Ziele mit hoher Fernkampfrüstung"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry",
   "Highland Warrior"
  ],
  "classes": [
   "archer",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 70,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 45,
   "wood": 35,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 80,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.625,
    "range": 4.5,
    "burst": false,
    "modifiers": [
     {
      "value": 6,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 6,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 45,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.625,
      "range": 4.5,
      "burst": false,
      "modifiers": [
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 45,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 8,
      "speed": 1.625,
      "range": 4.5,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 45,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 9,
      "speed": 1.625,
      "range": 4.5,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 9,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "hippodrome-horseman",
  "name": "Hippodrome Horseman",
  "unique": true,
  "civs": [
   "mac"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/hippodrome-horseman-1.png",
  "description": "Fast cavalry that enhances damage of nearby cavalry.\n+ High movement speed\n+ Health regeneration\n- Weak against melee units\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ High movement speed",
    "+ Health regeneration",
    "- Weak against melee units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Regeneration der Gesundheit",
    "- Schwach gegen Nahkampfeinheiten",
    "- Konter durch Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 200,
  "armor": {
   "melee": 2,
   "ranged": 3
  },
  "movement": 1.875,
  "costs": {
   "food": 130,
   "wood": 30,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 190,
   "popcap": 1,
   "time": 20
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 13,
    "speed": 1.75,
    "range": 0.375,
    "burst": false,
    "modifiers": [
     {
      "value": 13,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 13,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 200,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1.875,
    "costs": {
     "food": 130,
     "wood": 30,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 190,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 13,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "hippodrome-riddari",
  "name": "Hippodrome Riddari",
  "unique": true,
  "civs": [
   "mac"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/hippodrome-riddari-1.png",
  "description": "Elite varangian cavalry that can enhance the movement speed of nearby infantry. \n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 250,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.7,
  "costs": {
   "food": 150,
   "wood": 0,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 300,
   "popcap": 1,
   "time": 30
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 29,
    "speed": 1.375,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Throwing Axe",
    "type": "melee",
    "damage": 18,
    "speed": 1.75,
    "range": 3.25,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "1": {
    "hp": 250,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.7,
    "costs": {
     "food": 150,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 300,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 29,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Throwing Axe",
      "type": "melee",
      "damage": 18,
      "speed": 1.75,
      "range": 3.25,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "hippodrome-scout",
  "name": "Hippodrome Scout",
  "unique": true,
  "civs": [
   "mac"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/hippodrome-scout-1.png",
  "description": "Lightly armed cavalry with increased vision and damage. Comes with an aura that increases damage of torches.\n+ Able to see into Stealth Forests\n+ Health regeneration\n+ High movement speed\n- Very weak in combat",
  "traits": {
   "en": [
    "+ Able to see into Stealth Forests",
    "+ Health regeneration",
    "+ High movement speed",
    "- Very weak in combat"
   ],
   "de": [
    "+ Sicht bei Waldtarnung",
    "- Regeneration der Gesundheit",
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Sehr schwach im Kampf"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "horse",
   "melee",
   "military",
   "military_cavalry",
   "scout"
  ],
  "category": "kavallerie",
  "hp": 200,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 100,
   "wood": 0,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 20
  },
  "weapons": [
   {
    "name": "Short Sword",
    "type": "melee",
    "damage": 5,
    "speed": 2,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "scout"
       ]
      ]
     },
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 200,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 100,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Short Sword",
      "type": "melee",
      "damage": 5,
      "speed": 2,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "scout"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "hirdman",
  "name": "Hirdman",
  "unique": true,
  "civs": [
   "vik"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/hirdman-2.png",
  "description": "Tough infantry with increased damage and armor.\n+ High armor\n- More expensive\n- Slow movement\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ High armor",
    "- More expensive",
    "- Slow movement",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Starke Rüstung",
    "- Teurer",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 125,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.175,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 26
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 12,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 125,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.175,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 165,
    "armor": {
     "melee": 5,
     "ranged": 4
    },
    "movement": 1.175,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 15,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 190,
    "armor": {
     "melee": 6,
     "ranged": 6
    },
    "movement": 1.175,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 16,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "hobelar",
  "name": "Hobelar",
  "unique": true,
  "civs": [
   "hl"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/hobelar-2.png",
  "description": "Cheap cavalry effective at raiding, flanking, and countering ranged units.\n+ Cheaper than a normal Horseman\n+ High movement speed\n- Weak against melee units\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ Cheaper than a normal Horseman",
    "+ High movement speed",
    "- Weak against melee units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Günstiger als ein normaler Reiter",
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Schwach gegen Nahkampfeinheiten",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 100,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.875,
  "costs": {
   "food": 75,
   "wood": 0,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 95,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Short Sword",
    "type": "melee",
    "damage": 7,
    "speed": 1.5,
    "range": 0.375,
    "burst": false,
    "modifiers": [
     {
      "value": 7,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 7,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   },
   {
    "name": "Spear Charge",
    "type": "melee",
    "damage": 7,
    "speed": 1.5,
    "range": 0.5375,
    "burst": true,
    "modifiers": [
     {
      "value": 7,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 7,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.875,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 95,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Short Sword",
      "type": "melee",
      "damage": 7,
      "speed": 1.5,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 7,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     },
     {
      "name": "Spear Charge",
      "type": "melee",
      "damage": 7,
      "speed": 1.5,
      "range": 0.5375,
      "burst": true,
      "modifiers": [
       {
        "value": 7,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 7,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 4
    },
    "movement": 1.875,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 95,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Short Sword",
      "type": "melee",
      "damage": 9,
      "speed": 1.5,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     },
     {
      "name": "Spear Charge",
      "type": "melee",
      "damage": 9,
      "speed": 1.5,
      "range": 0.5375,
      "burst": true,
      "modifiers": [
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 145,
    "armor": {
     "melee": 0,
     "ranged": 7
    },
    "movement": 1.875,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 95,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Short Sword",
      "type": "melee",
      "damage": 12,
      "speed": 1.5,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 12,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     },
     {
      "name": "Spear Charge",
      "type": "melee",
      "damage": 12,
      "speed": 1.5,
      "range": 0.5375,
      "burst": true,
      "modifiers": [
       {
        "value": 12,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 12,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "horse-archer",
  "name": "Horse Archer",
  "unique": false,
  "civs": [
   "by",
   "ru"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/horse-archer-3.png",
  "description": "Highly mobile ranged cavalry effective against slower melee units.\n+ High mobility\n- Weak vs ranged units\n\nMercenary that can be purchased per 3 units for a total of 330 Olive Oil.\n\nThis Mercenary can only be purchased on Mercenary Houses built near a neutral Trade Post that list this unit. The chance of this unit being available on a Trade Post is 20%.",
  "traits": {
   "en": [
    "+ High mobility",
    "- Weak vs ranged units"
   ],
   "de": [
    "+ Hohe Mobilität",
    "- Schwach gegen Fernkämpfer"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 85,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 110,
   "silver": 0,
   "total": 110,
   "popcap": 1,
   "time": 60
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 10,
    "speed": 1.75,
    "range": 4.5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 85,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 110,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 60
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 10,
      "speed": 1.75,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 110,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 60
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 12,
      "speed": 1.75,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "horseman",
  "name": "Horseman",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "by",
   "ch",
   "en",
   "fr",
   "gol",
   "hr",
   "ja",
   "je",
   "jin",
   "kt",
   "mac",
   "mo",
   "ru",
   "sco",
   "vik",
   "zx"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/horseman-2.png",
  "description": "Fast cavalry effective at raiding, flanking, and countering ranged units.\n+ High movement speed\n- Weak against melee units\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ High movement speed",
    "- Weak against melee units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Schwach gegen Nahkampfeinheiten",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 110,
  "armor": {
   "melee": 0,
   "ranged": 2
  },
  "movement": 1.875,
  "costs": {
   "food": 100,
   "wood": 20,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 45
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 8,
    "speed": 1.75,
    "range": 0.375,
    "burst": false,
    "modifiers": [
     {
      "value": 8,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 8,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 2
    },
    "movement": 1.875,
    "costs": {
     "food": 100,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 45
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 8,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 8,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 125,
    "armor": {
     "melee": 0,
     "ranged": 2
    },
    "movement": 1.875,
    "costs": {
     "food": 100,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 155,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.875,
    "costs": {
     "food": 100,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 11,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 11,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 180,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.875,
    "costs": {
     "food": 100,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 13,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "hospitaller-knight",
  "name": "Hospitaller Knight",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/hospitaller-knight-2.png",
  "description": "Tough infantry with good damage, heals friendly units.\n+ High armor\n- Slow movement\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ High armor",
    "- Slow movement",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Starke Rüstung",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry",
   "Healer"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 145,
  "armor": {
   "melee": 2,
   "ranged": 1
  },
  "movement": 1.25,
  "costs": {
   "food": 50,
   "wood": 0,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 110,
   "popcap": 1,
   "time": 21
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 10,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 145,
    "armor": {
     "melee": 2,
     "ranged": 1
    },
    "movement": 1.25,
    "costs": {
     "food": 50,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 21
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 10,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 170,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.25,
    "costs": {
     "food": 50,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 21
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 195,
    "armor": {
     "melee": 4,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 50,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 21
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 14,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "huihui-pao",
  "name": "Huihui Pao",
  "unique": false,
  "civs": [
   "by",
   "mac",
   "mo"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/huihui-pao-4.png",
  "description": "Massive siege engine with incredible range, extra effective at destroying buildings and walls.\n+ Extremely long range\n- Must be set up to fire\n\nMercenary that can be purchased for 1000 Olive Oil.",
  "traits": {
   "en": [
    "+ Extremely long range",
    "- Must be set up to fire"
   ],
   "de": [
    "+ Extrem hohe Reichweite"
   ]
  },
  "displayClasses": [
   "Siege",
   "Khaganate Unit"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 260,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 80
  },
  "movement": 0.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 1000,
   "silver": 0,
   "total": 1000,
   "popcap": 2,
   "time": 69
  },
  "weapons": [
   {
    "name": "Huihui Pao",
    "type": "siege",
    "damage": 75,
    "speed": 13.625,
    "range": 18,
    "burst": false,
    "modifiers": [
     {
      "value": 600,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 200,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 260,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 1000,
     "silver": 0,
     "total": 1000,
     "popcap": 2,
     "time": 69
    },
    "weapons": [
     {
      "name": "Huihui Pao",
      "type": "siege",
      "damage": 75,
      "speed": 13.625,
      "range": 18,
      "burst": false,
      "modifiers": [
       {
        "value": 600,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 200,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 80
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "hulk",
  "name": "Hulk",
  "unique": false,
  "civs": [
   "en",
   "hl",
   "hr",
   "je",
   "kt",
   "od",
   "ot",
   "sco"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/hulk-2.png",
  "description": "Ship equipped with broadside ballistae.\n+ Strong against Arrow Ships\n- Lower maneuverability",
  "traits": {
   "en": [
    "+ Strong against Arrow Ships",
    "- Lower maneuverability"
   ],
   "de": [
    "+ Stark gegen Bogenschützenschiffe",
    "- Schlechte Manövrierfähigkeit"
   ]
  },
  "displayClasses": [
   "Springald Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 450,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.375,
  "costs": {
   "food": 110,
   "wood": 200,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 340,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Ballista",
    "type": "ranged",
    "damage": 35,
    "speed": 4.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 45,
      "property": "rangedAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 55,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 450,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.375,
    "costs": {
     "food": 110,
     "wood": 200,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 35,
      "speed": 4.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 45,
        "property": "rangedAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 55,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "hunting-canoe",
  "name": "Hunting Canoe",
  "unique": false,
  "civs": [
   "ma"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/hunting-canoe-2.png",
  "description": "Light war vessel armed with a crew of archers.\n+ Increased maneuverability and speed.\n+ Benefits from ranged damage Blacksmith technology",
  "traits": {
   "en": [
    "+ Increased maneuverability and speed.",
    "+ Benefits from ranged damage Blacksmith technology"
   ],
   "de": [
    "+ Erhöhte Manövrierfähigkeit und Geschwindigkeit",
    "+ Profitiert von Fernkampfschaden-Schmiedetechnologie"
   ]
  },
  "displayClasses": [
   "Archer Ship"
  ],
  "classes": [
   "archer_ship",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 300,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.75,
  "costs": {
   "food": 80,
   "wood": 150,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 230,
   "popcap": 3,
   "time": 25
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.5,
    "range": 6.5,
    "burst": false,
    "modifiers": [
     {
      "value": 18,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "fireship"
       ]
      ]
     }
    ],
    "burstCount": 5
   }
  ],
  "ages": {
   "2": {
    "hp": 300,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.75,
    "costs": {
     "food": 80,
     "wood": 150,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 3,
     "time": 25
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.5,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "fireship"
         ]
        ]
       }
      ],
      "burstCount": 5
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "ikko-ikki-monk",
  "name": "Ikko-ikki Monk",
  "unique": true,
  "civs": [
   "sen"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/ikko-ikki-monk-3.png",
  "description": "Warrior Monk with strong combat capabilities that heals nearby units when attacking. Does not have a targeted heal ability.\n+ Can heal themselves\n- Slow move speed",
  "traits": {
   "en": [
    "+ Can heal themselves",
    "- Slow move speed"
   ],
   "de": [
    "+ Kann sich selbst heilen",
    "- Langsame Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Religious Melee Infantry"
  ],
  "classes": [
   "infantry",
   "melee",
   "melee_infantry",
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 160,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 100,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 200,
   "popcap": 1,
   "time": 25
  },
  "weapons": [
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 13,
    "speed": 1.375,
    "range": 0.75,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 160,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 100,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 13,
      "speed": 1.375,
      "range": 0.75,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "imam",
  "name": "Imam",
  "unique": false,
  "civs": [
   "ab",
   "ma",
   "ot",
   "tug"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/imam-3.png",
  "description": "Support unit with no combat capability. Can pick up Relics, convert enemy units, and capture Sacred Sites.\n+ Heals friendly units\n- Slow movement speed",
  "traits": {
   "en": [
    "+ Heals friendly units",
    "- Slow movement speed"
   ],
   "de": [
    "+ Heilt verbündete Einheiten",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 30
  },
  "weapons": [],
  "ages": {
   "2": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   },
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "imperial-guard",
  "name": "Imperial Guard",
  "unique": true,
  "civs": [
   "zx"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/imperial-guard-4.png",
  "description": "Expensive cavalry with high damage and melee armor. Effective against melee units.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen\n\nRequires Dynastic Protectors researched at Zhu Xi's Library.",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Wird von Speerkämpfern und Armbrustschützen gekontert."
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 340,
  "armor": {
   "melee": 10,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 140,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 280,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 28,
    "speed": 1.625,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 45,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 340,
    "armor": {
     "melee": 10,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 140,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 280,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 28,
      "speed": 1.625,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 45,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "iron-pagoda",
  "name": "Iron Pagoda",
  "unique": true,
  "civs": [
   "jin"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/iron-pagoda-2.png",
  "description": "Expensive cavalry with moderate area splash damage and high melee armor. Effective against melee units.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Wird von Speerkämpfern und Armbrustschützen gekontert"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 210,
  "armor": {
   "melee": 4,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 115,
   "wood": 0,
   "gold": 125,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Podao",
    "type": "melee",
    "damage": 17,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 25,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 210,
    "armor": {
     "melee": 4,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 115,
     "wood": 0,
     "gold": 125,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Podao",
      "type": "melee",
      "damage": 17,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 25,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 255,
    "armor": {
     "melee": 6,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 115,
     "wood": 0,
     "gold": 125,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Podao",
      "type": "melee",
      "damage": 21,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 31,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 295,
    "armor": {
     "melee": 7,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 115,
     "wood": 0,
     "gold": 125,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Podao",
      "type": "melee",
      "damage": 24,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 36,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": true,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "janissary",
  "name": "Janissary",
  "unique": true,
  "civs": [
   "ot"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/janissary-3.png",
  "description": "Powerful infantry effective against cavalry and can repair siege engines.\n+ High damage\n+ Bonus damage against cavalry\n- High cost\n- Slow movement speed\n- Receives additional damage from Archers.",
  "traits": {
   "en": [
    "+ High damage",
    "+ Bonus damage against cavalry",
    "- High cost",
    "- Slow movement speed"
   ],
   "de": [
    "+ Hoher Schaden",
    "+ Bonusschaden gegen Kavallerie",
    "- Hohe Kosten",
    "- Langsame Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Light Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "infantry_light",
   "light_gunpowder",
   "light_gunpowder_infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 60,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 1,
   "time": 24
  },
  "weapons": [
   {
    "name": "Trench Gun",
    "type": "ranged",
    "damage": 16,
    "speed": 1.5,
    "range": 3.5,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 60,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Trench Gun",
      "type": "ranged",
      "damage": 16,
      "speed": 1.5,
      "range": 3.5,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 105,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 60,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Trench Gun",
      "type": "ranged",
      "damage": 20,
      "speed": 1.5,
      "range": 3.5,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "rangedAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "javelin-thrower",
  "name": "Javelin Thrower",
  "unique": false,
  "civs": [
   "by",
   "ma"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/javelin-thrower-2.png",
  "description": "Ranged infantry effective against other ranged units.\n+ Anti-ranged specialist\n+ Increased weapon range\n+ Comes with ranged armor\n- Low health\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Anti-ranged specialist",
    "+ Increased weapon range",
    "+ Comes with ranged armor",
    "- Low health"
   ],
   "de": [
    "+ Anti-Fernkampf-Spezialist",
    "+ Erhöhte Waffenreichweite",
    "+ Verfügt über Fernkampfrüstung",
    "- Niedrige Gesundheit"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 70,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.25,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 115,
   "silver": 0,
   "total": 115,
   "popcap": 1,
   "time": 80
  },
  "weapons": [
   {
    "name": "Javelin",
    "type": "ranged",
    "damage": 8,
    "speed": 2.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "rangedAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 115,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 8,
      "speed": 2.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 4
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 115,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 10,
      "speed": 2.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 115,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 13,
      "speed": 2.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 13,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jeanne-darc-blast-cannon",
  "name": "Jeanne d'Arc - Blast Cannon",
  "unique": true,
  "civs": [
   "je"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/jeanne-darc-blast-cannon-4.png",
  "description": "Elite siege cavalry leader with high damage. Exceptionally effective vs buildings. If Jeanne is defeated, she will reappear at a Town Center. \n+ Heavy armor\n+ Good damage vs buildings\n- Countered only by superior numbers",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Good damage vs buildings",
    "- Countered only by superior numbers"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Guter Schaden gegen Gebäude",
    "- Nur durch überlegene Zahlen konterbar"
   ]
  },
  "displayClasses": [
   "Heavy Siege Cavalry",
   "Hero"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "gunpowder",
   "heavy",
   "hero",
   "horse",
   "knight",
   "leader",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 480,
  "armor": {
   "melee": 5,
   "ranged": 5
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 1000,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "siege",
    "damage": 40,
    "speed": 2.125,
    "range": 1.25,
    "burst": false,
    "modifiers": [
     {
      "value": 200,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 480,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 1000,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "siege",
      "damage": 40,
      "speed": 2.125,
      "range": 1.25,
      "burst": false,
      "modifiers": [
       {
        "value": 200,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jeanne-darc-hunter",
  "name": "Jeanne d'Arc - Hunter",
  "unique": true,
  "civs": [
   "je"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/jeanne-darc-hunter-2.png",
  "description": "Strong ranged infantry with good damage vs unarmored targets, and bonus damage vs spearmen. If Jeanne is defeated, she can be brought back at a Town Center.\n+ High rate of fire\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High rate of fire",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hohe Feuerrate",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry",
   "Hero"
  ],
  "classes": [
   "archer",
   "hero",
   "infantry",
   "infantry_light",
   "leader",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 225,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.375,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 250,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 5,
    "speed": 1.625,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 8,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 14,
      "property": "rangedAttack",
      "groups": [
       [
        "animal",
        "huntable"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 225,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 250,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 5,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 14,
        "property": "rangedAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jeanne-darc-knight",
  "name": "Jeanne d'Arc - Knight",
  "unique": true,
  "civs": [
   "je"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/jeanne-darc-knight-3.png",
  "description": "Powerful heavy cavalry leader with high damage and health. If Jeanne is defeated, she can be brought back at a Town Center.\n+ Heavy armor\n+ Fast movement\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Fast movement",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry",
   "Hero"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "hero",
   "horse",
   "knight",
   "leader",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 360,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 500,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 16,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "animal",
        "huntable"
       ]
      ]
     }
    ]
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 24,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": [
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "animal",
        "huntable"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 360,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 500,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 16,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 24,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jeanne-darc-markswoman",
  "name": "Jeanne d'Arc - Markswoman",
  "unique": true,
  "civs": [
   "je"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/jeanne-darc-markswoman-4.png",
  "description": "Elite heavy siege cavalry leader with high damage. Exceptionally effective vs buildings. If Jeanne is defeated, she will reappear at a Town Center.\n+ Heavy armor \n+ Long range \n+ Good damage vs buildings\n- Countered only by superior buildings",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Long range",
    "+ Good damage vs buildings",
    "- Countered only by superior buildings"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Hohe Reichweite",
    "+ Guter Schaden gegen Gebäude",
    "- Nur durch überlegene Zahlen konterbar"
   ]
  },
  "displayClasses": [
   "Siege Cavalry",
   "Hero"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "gunpowder",
   "hero",
   "horse",
   "knight",
   "leader",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 400,
  "armor": {
   "melee": 2,
   "ranged": 2
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 1000,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 28,
    "speed": 2.125,
    "range": 7,
    "burst": false,
    "modifiers": [
     {
      "value": 200,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "infantry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 400,
    "armor": {
     "melee": 2,
     "ranged": 2
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 1000,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 28,
      "speed": 2.125,
      "range": 7,
      "burst": false,
      "modifiers": [
       {
        "value": 200,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jeanne-darc-mounted-archer",
  "name": "Jeanne d'Arc - Mounted Archer",
  "unique": true,
  "civs": [
   "je"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/jeanne-darc-mounted-archer-3.png",
  "description": "A powerful cavalry archer with exceptional range and damage. If Jeanne is defeated, she can be brought back at a Town Center.\n+ Long range\n+ Good damage\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Long range",
    "+ Good damage",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hohe Reichweite",
    "+ Guter Schaden",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry",
   "Hero"
  ],
  "classes": [
   "archer",
   "armored",
   "cavalry",
   "cavalry_archer",
   "cavalry_armored",
   "hero",
   "horse",
   "knight",
   "leader",
   "melee",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 280,
  "armor": {
   "melee": 1,
   "ranged": 1
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 500,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 15,
    "speed": 1.625,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 8,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 14,
      "property": "rangedAttack",
      "groups": [
       [
        "animal",
        "huntable"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 280,
    "armor": {
     "melee": 1,
     "ranged": 1
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 500,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 15,
      "speed": 1.625,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 14,
        "property": "rangedAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jeanne-darc-woman-at-arms",
  "name": "Jeanne d'Arc - Woman-at-Arms",
  "unique": true,
  "civs": [
   "je"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/jeanne-darc-woman-at-arms-2.png",
  "description": "Strong heavy infantry leader with good armor and health. If Jeanne is defeated, she can be brought back at a Town Center.\n+ Heavy armor\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry",
   "Hero"
  ],
  "classes": [
   "armored",
   "heavy",
   "hero",
   "infantry",
   "leader",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 225,
  "armor": {
   "melee": 3,
   "ranged": 2
  },
  "movement": 1.375,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 250,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 10,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "animal",
        "huntable"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 225,
    "armor": {
     "melee": 3,
     "ranged": 2
    },
    "movement": 1.375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 250,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 10,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jeannes-champion",
  "name": "Jeanne's Champion",
  "unique": true,
  "civs": [
   "je"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/jeannes-champion-3.png",
  "description": "Tough infantry that excels at countering Spearmen.\n+ High armor\n+ Bonus damage against Spearmen\n- Slow move speed\n- Countered by Knights, Lancers, and Crossbowmen\n\nUpgrades to Elite when Jeanne reaches level 4.",
  "traits": {
   "en": [
    "+ High armor",
    "+ Bonus damage against Spearmen",
    "- Slow move speed",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Gute Rüstung",
    "+ Extraschaden gegen Speerkämpfer",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 175,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.125,
  "costs": {
   "food": 150,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 190,
   "popcap": 1,
   "time": 28
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 13,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 8,
      "property": "meleeAttack",
      "groups": [
       [
        "spearman"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 175,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 150,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 190,
     "popcap": 1,
     "time": 28
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 13,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "meleeAttack",
        "groups": [
         [
          "spearman"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 210,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.125,
    "costs": {
     "food": 150,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 190,
     "popcap": 1,
     "time": 28
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 16,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "spearman"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jeannes-rider",
  "name": "Jeanne's Rider",
  "unique": true,
  "civs": [
   "je"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/jeannes-rider-3.png",
  "description": "Fast cavalry effective at raiding, flanking, and countering Crossbowmen.\n+ High movement speed\n+ Bonus damage against Crossbowmen\n- Weak against melee units\n- Countered by Spearmen\n\nUpgrades to Elite when Jeanne reaches level 4.",
  "traits": {
   "en": [
    "+ High movement speed",
    "+ Bonus damage against Crossbowmen",
    "- Weak against melee units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Bonusschaden gegen Armbrustschützen",
    "- Schwach gegen Nahkampfeinheiten",
    "- Wird von Speerkämpfern gekontert"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 170,
  "armor": {
   "melee": 0,
   "ranged": 6
  },
  "movement": 1.875,
  "costs": {
   "food": 180,
   "wood": 0,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 200,
   "popcap": 1,
   "time": 30
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 13,
    "speed": 1.75,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 7,
      "property": "meleeAttack",
      "groups": [
       [
        "crossbowman"
       ]
      ]
     },
     {
      "value": 13,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 170,
    "armor": {
     "melee": 0,
     "ranged": 6
    },
    "movement": 1.875,
    "costs": {
     "food": 180,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 13,
      "speed": 1.75,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "meleeAttack",
        "groups": [
         [
          "crossbowman"
         ]
        ]
       },
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 205,
    "armor": {
     "melee": 0,
     "ranged": 7
    },
    "movement": 1.875,
    "costs": {
     "food": 180,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 16,
      "speed": 1.75,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "crossbowman"
         ]
        ]
       },
       {
        "value": 16,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "junk",
  "name": "Junk",
  "unique": false,
  "civs": [
   "ch",
   "ja",
   "jin",
   "sen",
   "zx"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/junk-2.png",
  "description": "Oared war vessel armed with a crew of archers.\n+ Increased maneuverability\n+ Benefits from ranged damage Blacksmith technology",
  "traits": {
   "en": [
    "+ Increased maneuverability",
    "+ Benefits from ranged damage Blacksmith technology"
   ],
   "de": [
    "+ Erhöhte Manövrierfähigkeit",
    "+ Profitiert von Fernkampfschaden-Schmiedetechnologie"
   ]
  },
  "displayClasses": [
   "Archer Ship"
  ],
  "classes": [
   "archer_ship",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 300,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.75,
  "costs": {
   "food": 80,
   "wood": 150,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 230,
   "popcap": 3,
   "time": 25
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.5,
    "range": 6.5,
    "burst": false,
    "modifiers": [
     {
      "value": 18,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "fireship"
       ]
      ]
     }
    ],
    "burstCount": 5
   }
  ],
  "ages": {
   "2": {
    "hp": 300,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.75,
    "costs": {
     "food": 80,
     "wood": 150,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 3,
     "time": 25
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.5,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "fireship"
         ]
        ]
       }
      ],
      "burstCount": 5
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "jylland-knight",
  "name": "Jylland Knight",
  "unique": true,
  "civs": [
   "vik"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/jylland-knight-3.png",
  "description": "Expensive cavalry with high damage and melee armor. Effective against melee units. Lower cost but with reduced damage and health. \n+ Heavy armor\n+ Strong in melee combat\n+ Grants 10 Gold on death\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "+ Grants 10 Gold on death",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "+ Gewährt 10 Gold beim Tod",
    "- Konter: Speerträger und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 200,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 90,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 210,
   "popcap": 1,
   "time": 30
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 22,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 33,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 200,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 90,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 210,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 22,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 33,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 235,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 90,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 210,
     "popcap": 1,
     "time": 30
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 26,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 38,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "kanabo-samurai",
  "name": "Kanabo Samurai",
  "unique": true,
  "civs": [
   "sen"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/kanabo-samurai-2.png",
  "description": "Tough infantry with good damage. Deals +6% of enemy max health as bonus damage.\n+ High health\n+ Strong against high health units \n- Slow move speed\n- Countered by Crossbowmen",
  "traits": {
   "en": [
    "+ High health",
    "+ Strong against high health units",
    "- Slow move speed",
    "- Countered by Crossbowmen"
   ],
   "de": [
    "+ Hohe Gesundheit",
    "+ Wirksam gegen Einheiten mit hoher Gesundheit",
    "- Niedrige Bewegungsgeschwindigkeit",
    "- Konter: Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 185,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.125,
  "costs": {
   "food": 130,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 1,
   "time": 24
  },
  "weapons": [
   {
    "name": "Kanabo",
    "type": "melee",
    "damage": 3,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 185,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.125,
    "costs": {
     "food": 130,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Kanabo",
      "type": "melee",
      "damage": 3,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 230,
    "armor": {
     "melee": 1,
     "ranged": 2
    },
    "movement": 1.125,
    "costs": {
     "food": 130,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Kanabo",
      "type": "melee",
      "damage": 4,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 260,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 130,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Kanabo",
      "type": "melee",
      "damage": 5,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0.06,
   "formation": false
  }
 },
 {
  "id": "katana-bannerman",
  "name": "Katana Bannerman",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/katana-bannerman-2.png",
  "description": "Samurai with an aura that increases damage of melee infantry. Comes with the Deflective Armor ability that periodically blocks attacks.\n+ Banner drops on death\n+ Heavy armor\n+ Increased move speed\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ Banner drops on death",
    "+ Heavy armor",
    "+ Increased move speed",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Banner fällt bei Tod",
    "+ Schwere Rüstung",
    "+ Erhöhte Bewegungsgeschwindigkeit",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "support",
  "hp": 155,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.375,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Katana",
    "type": "melee",
    "damage": 8,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 155,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.375,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Katana",
      "type": "melee",
      "damage": 8,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "keshik",
  "name": "Keshik",
  "unique": false,
  "civs": [
   "by",
   "gol",
   "mo"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/keshik-2.png",
  "description": "Expensive cavalry with high damage and a powerful charge attack. Effective against most units.\n+ Heavy armor\n+ Strong in melee combat\n+ Restores health after every attack\n- Less health than Lancers\n- Countered by Spearmen and Crossbowmen\n\nMercenary that can be purchased per 2 units for a total of 380 Olive Oil.\n\nRequires the Eastern Mercenary Contract.",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "+ Restores health after every attack",
    "- Less health than Lancers"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "+ Heilt TP nach jedem Angriff",
    "- Weniger TP als Lanzenreiter"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 150,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 190,
   "silver": 0,
   "total": 190,
   "popcap": 1,
   "time": 66
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 15,
    "speed": 1.375,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 23,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 150,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 190,
     "silver": 0,
     "total": 190,
     "popcap": 1,
     "time": 66
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 15,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 23,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 180,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 190,
     "silver": 0,
     "total": 190,
     "popcap": 1,
     "time": 66
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 19,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 29,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 215,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 190,
     "silver": 0,
     "total": 190,
     "popcap": 1,
     "time": 66
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 23,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 35,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "khaganate-horse-archer",
  "name": "Khaganate Elite Horse Archer",
  "unique": false,
  "civs": [
   "mo"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/horse-archer-4.png",
  "description": "Highly mobile ranged cavalry effective against slower melee units.\n+ High mobility\n- Weak vs ranged units\n\nRandomly spawns 5 at the time from the Khaganate Palace.",
  "traits": {
   "en": [
    "+ High mobility",
    "- Weak vs ranged units"
   ],
   "de": [
    "+ Hohe Mobilität",
    "- Schwach gegen Fernkämpfer"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry",
   "Khaganate Unit"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 100,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 5,
   "time": 55
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 12,
    "speed": 1.75,
    "range": 4.5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 5,
     "time": 55
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 12,
      "speed": 1.75,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "khaganate-knight",
  "name": "Khaganate Elite Knight",
  "unique": false,
  "civs": [
   "mo"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/knight-4.png",
  "description": "Expensive cavalry with high damage and melee armor. Effective against melee units.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen\n\nRandomly spawns 3 at the time from the Khaganate Palace.",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Wird von Speerkämpfern und Armbrustschützen gekontert."
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry",
   "Khaganate Unit"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 270,
  "armor": {
   "melee": 5,
   "ranged": 5
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 3,
   "time": 66
  },
  "weapons": [
   {
    "name": "Poleax",
    "type": "melee",
    "damage": 29,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 270,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 3,
     "time": 66
    },
    "weapons": [
     {
      "name": "Poleax",
      "type": "melee",
      "damage": 29,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "khaganate-mangudai",
  "name": "Khaganate Elite Mangudai",
  "unique": true,
  "civs": [
   "mo"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/mangudai-4.png",
  "description": "Confounding mobile ranged cavalry that can fire at a slower rate while moving.\n+ High rate of fire\n- Low weapon range\n\nRandomly spawns from the Khaganate Palace.",
  "traits": {
   "en": [
    "+ High rate of fire",
    "- Low weapon range"
   ],
   "de": [
    "+ Hohe Feuerrate"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry",
   "Khaganate Unit"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 120,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.5625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 55
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 8,
    "speed": 0.875,
    "range": 3.5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 55
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 8,
      "speed": 0.875,
      "range": 3.5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "khaganate-palace-guard",
  "name": "Khaganate Elite Palace Guard",
  "unique": false,
  "civs": [
   "mo"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/palace-guard-4.png",
  "description": "Tough infantry with good damage. Move faster than Men-At-Arms, but with reduced armor.\n+ Heavy armor\n- Countered by Knights, Lancers, and Crossbowmen.\n\nRandomly spawns 5 at the time from the Khaganate Palace.",
  "traits": {
   "en": [
    "+ Heavy armor",
    "- Countered by Knights, Lancers, and Crossbowmen."
   ],
   "de": [
    "+ Schwere Rüstung",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry",
   "Khaganate Unit"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 180,
  "armor": {
   "melee": 4,
   "ranged": 5
  },
  "movement": 1.375,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 5,
   "time": 55
  },
  "weapons": [
   {
    "name": "Guandao",
    "type": "melee",
    "damage": 14,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 180,
    "armor": {
     "melee": 4,
     "ranged": 5
    },
    "movement": 1.375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 5,
     "time": 55
    },
    "weapons": [
     {
      "name": "Guandao",
      "type": "melee",
      "damage": 14,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "khaganate-nest-of-bees",
  "name": "Khaganate Nest of Bees",
  "unique": false,
  "civs": [
   "mo"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/nest-of-bees-4.png",
  "description": "Innovative field weapon capable of firing a barrage of rockets to damage defensive positions and clumped enemy troops.\n+ Good area of effect damage against most targets\n- Slowest movement speed\n- Weak if surrounded\n\nRandomly spawns from the Khaganate Palace.",
  "traits": {
   "en": [
    "+ Good area of effect damage against most targets",
    "- Slowest movement speed",
    "- Weak if surrounded"
   ],
   "de": [
    "+ Guter Flächenschaden gegen die meisten Ziele",
    "- Niedrigste Bewegungsgeschwindigkeit",
    "- Schwach bei Umzingelung"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder",
   "Khaganate Unit"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 120,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.8125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 3,
   "time": 55
  },
  "weapons": [
   {
    "name": "Rocket Arrow",
    "type": "siege",
    "damage": 6,
    "speed": 6.5,
    "range": 7.5,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 2,
      "property": "siegeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ],
    "burstCount": 7
   }
  ],
  "ages": {
   "4": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.8125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 3,
     "time": 55
    },
    "weapons": [
     {
      "name": "Rocket Arrow",
      "type": "siege",
      "damage": 6,
      "speed": 6.5,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 2,
        "property": "siegeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ],
      "burstCount": 7
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "khaganate-warrior-monk",
  "name": "Khaganate Warrior Monk",
  "unique": false,
  "civs": [
   "mo"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/warrior-monk-1.png",
  "description": "Military-minded support unit that improves combat capabilities of nearby units after it attacks. Can pick up Relics, convert enemy units, and capture Sacred Sites.\n+ Heals friendly units\n+ High utility in large armies\n- Low damage\n\nRandomly spawns 2 at the time from the Khaganate Palace.",
  "traits": {
   "en": [
    "+ Heals friendly units",
    "+ High utility in large armies",
    "- Low damage"
   ],
   "de": [
    "+ Heilt verbündete Einheiten",
    "+ Hohe Vielseitigkeit in großen Armeen",
    "- Geringer Schaden"
   ]
  },
  "displayClasses": [
   "Religious Cavalry",
   "Khaganate Unit"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 190,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 2,
   "time": 44
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 11,
    "speed": 1.75,
    "range": 0.75,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 190,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 2,
     "time": 44
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.75,
      "range": 0.75,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "khan",
  "name": "Khan",
  "unique": true,
  "civs": [
   "mo"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/khan-1.png",
  "description": "Ranged Cavalry Leader able to use Signal Arrows to enhance nearby military units. Reappears at a Town Center if killed.\n+ Vision and herding of a Scout\n+ Automatically improves with each Age\n- Only one Khan per Mongol player",
  "traits": {
   "en": [
    "+ Vision and herding of a Scout",
    "+ Automatically improves with each Age",
    "- Only one Khan per Mongol player"
   ],
   "de": [
    "+ Sicht und Hüten eines Spähers",
    "+ Wird automatisch mit jedem Zeitalter verbessert",
    "- Nur ein Khan pro mongolischem Spieler."
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_archer",
   "horse",
   "khan",
   "military",
   "ranged",
   "scout"
  ],
  "category": "kavallerie",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 0,
   "time": 18
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 2,
    "speed": 2,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 1,
      "property": "rangedAttack",
      "groups": [
       [
        "animal",
        "huntable"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 0,
     "time": 18
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 2,
      "speed": 2,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 1,
        "property": "rangedAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 115,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 0,
     "time": 18
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 3,
      "speed": 2,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 1,
        "property": "rangedAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 300,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 0,
     "time": 18
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 2,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 1,
        "property": "rangedAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 450,
    "armor": {
     "melee": 2,
     "ranged": 2
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 0,
     "time": 18
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 24,
      "speed": 2,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 1,
        "property": "rangedAttack",
        "groups": [
         [
          "animal",
          "huntable"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "khans-hunter",
  "name": "Khan's Hunter",
  "unique": true,
  "civs": [
   "mo"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/khans-hunter-2.png",
  "description": "Supporting Cavalry Archer that can fire while moving. Has the Khan's Hunter Aura that improves the range of nearby ranged units.\n+High Mobility\n+Excellent Vision\n-Low Health",
  "traits": {
   "en": [],
   "de": [
    "+ Hohe Mobilität",
    "+ Hervorragende Sicht",
    "- Niedrige Gesundheit"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 75,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.5625,
  "costs": {
   "food": 0,
   "wood": 60,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 20
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 4,
    "speed": 2,
    "range": 4.25,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 75,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5625,
    "costs": {
     "food": 0,
     "wood": 60,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 4,
      "speed": 2,
      "range": 4.25,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5625,
    "costs": {
     "food": 0,
     "wood": 60,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 5,
      "speed": 2,
      "range": 4.25,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5625,
    "costs": {
     "food": 0,
     "wood": 60,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 2,
      "range": 4.25,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "kharash",
  "name": "Kharash",
  "unique": true,
  "civs": [
   "gol"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/kharash-2.png",
  "description": "Low health and damage melee infantry that passively increases the armor of nearby units.\n+ Low cost and large recruitment batch \n- Weak against all types",
  "traits": {
   "en": [
    "+ Low cost and large recruitment batch",
    "- Weak against all types"
   ],
   "de": [
    "+ Niedrige Kosten und große Rekrutierungszahlen",
    "- Schwach gegen alle Feindtypen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 50,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 50,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 50,
   "popcap": 1,
   "time": 20
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 6,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 50,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 50,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 50,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 6,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "king",
  "name": "King",
  "unique": true,
  "civs": [
   "en"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/king-2.png",
  "description": "A mighty King, a powerful heavy cavalry unit. Heals nearby out of combat units by 2 health every 1 seconds.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "hero",
   "horse",
   "knight",
   "leader",
   "melee",
   "military"
  ],
  "category": "kavallerie",
  "hp": 220,
  "armor": {
   "melee": 2,
   "ranged": 2
  },
  "movement": 1.6875,
  "costs": {
   "food": 100,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 200,
   "popcap": 1,
   "time": 50
  },
  "weapons": [
   {
    "name": "Great Sword",
    "type": "melee",
    "damage": 16,
    "speed": 2.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 24,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 220,
    "armor": {
     "melee": 2,
     "ranged": 2
    },
    "movement": 1.6875,
    "costs": {
     "food": 100,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 50
    },
    "weapons": [
     {
      "name": "Great Sword",
      "type": "melee",
      "damage": 16,
      "speed": 2.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 24,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "kipchak-archer",
  "name": "Kipchak Archer",
  "unique": true,
  "civs": [
   "gol"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/kipchak-archer-3.png",
  "description": "Highly mobile ranged cavalry effective against slower melee units and will cause units hit to bleed. Any healing will remove the bleed.\n+ High mobility\n- Low damage\n- Weak vs ranged units",
  "traits": {
   "en": [
    "+ High mobility",
    "- Low damage",
    "- Weak vs ranged units"
   ],
   "de": [
    "+ Hohe Mobilität",
    "- Geringer Schaden",
    "- Schwach gegen Fernkampfeinheiten"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "military_cavalry",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 105,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 80,
   "wood": 70,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 48
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 10,
    "speed": 2.125,
    "range": 4.5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 105,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 70,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 48
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 10,
      "speed": 2.125,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 70,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 48
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 12,
      "speed": 2.125,
      "range": 4.5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "kirkman",
  "name": "Kirkman",
  "unique": false,
  "civs": [
   "sco"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/kirkman-2.png",
  "description": "Support unit that can establish and gather from Fishponds. Can pick up Relics, convert enemy units, and capture Sacred Sites starting in the Castle Age (III).\n+ Heals friendly units\n- Slow movement speed",
  "traits": {
   "en": [
    "+ Heals friendly units",
    "- Slow movement speed"
   ],
   "de": [
    "+ Heilt verbündete Einheiten",
    "- Langsame Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 50,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 30
  },
  "weapons": [],
  "ages": {
   "2": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 50,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "knight",
  "name": "Knight",
  "unique": false,
  "civs": [
   "en",
   "hl",
   "hr",
   "ru",
   "sco"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/knight-3.png",
  "description": "Expensive cavalry with high damage and melee armor. Effective against melee units.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Wird von Speerkämpfern und Armbrustschützen gekontert."
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 190,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 19,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 190,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 19,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 230,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 24,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 270,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 29,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "lancer",
  "name": "Lancer",
  "unique": false,
  "civs": [
   "ab",
   "ch",
   "de",
   "ot",
   "tug",
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/lancer-3.png",
  "description": "Expensive cavalry with high damage and melee armor. Effective against melee units.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Wird von Speerkämpfern und Armbrustschützen gekontert."
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 230,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 24,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 230,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 24,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 270,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 29,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "landsknecht",
  "name": "Landsknecht",
  "unique": false,
  "civs": [
   "by",
   "hr"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/landsknecht-3.png",
  "description": "Brave unarmored infantry with an enormous two-handed sword, effective in mixed armies.\n+ Melee attack deals area damage\n- Low health\n- Countered by Archers\n\nMercenary that can be purchased per 3 units for a total of 450 Olive Oil.\n\nRequires the Western Mercenary Contract.",
  "traits": {
   "en": [
    "+ Melee attack deals area damage",
    "- Low health",
    "- Countered by Archers"
   ],
   "de": [
    "+ Nahkampfangriffe verursachen Flächenschaden",
    "- Niedrige Gesundheit",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "armored",
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 150,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 80
  },
  "weapons": [
   {
    "name": "Zweihander",
    "type": "melee",
    "damage": 17,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 150,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Zweihander",
      "type": "melee",
      "damage": 17,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 105,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 150,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Zweihander",
      "type": "melee",
      "damage": 21,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": true,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "light-junk",
  "name": "Light Junk",
  "unique": false,
  "civs": [
   "gol",
   "mo"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/light-junk-2.png",
  "description": "Light war vessel armed with a crew of archers.\n+ Increased maneuverability and speed.\n+ Benefits from ranged damage Blacksmith technology",
  "traits": {
   "en": [
    "+ Increased maneuverability and speed.",
    "+ Benefits from ranged damage Blacksmith technology"
   ],
   "de": [
    "+ Erhöhte Manövrierfähigkeit und Geschwindigkeit",
    "+ Profitiert von Fernkampfschaden-Schmiedetechnologie"
   ]
  },
  "displayClasses": [
   "Archer Ship"
  ],
  "classes": [
   "archer_ship",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 300,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.75,
  "costs": {
   "food": 80,
   "wood": 150,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 230,
   "popcap": 3,
   "time": 25
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.5,
    "range": 6.5,
    "burst": false,
    "modifiers": [
     {
      "value": 18,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "fireship"
       ]
      ]
     }
    ],
    "burstCount": 5
   }
  ],
  "ages": {
   "2": {
    "hp": 300,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.75,
    "costs": {
     "food": 80,
     "wood": 150,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 3,
     "time": 25
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.5,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "fireship"
         ]
        ]
       }
      ],
      "burstCount": 5
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "limitanei",
  "name": "Limitanei",
  "unique": true,
  "civs": [
   "by"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/limitanei-1.png",
  "description": "Infantry best used against cavalry. Can enter Shield Wall to take reduced ranged damage.\n+ Anti-cavalry specialist\n+ Additional damage against Elephants\n+ Increased health\n- Shield Wall reduces move speed\n- Weak vs heavy infantry\n- Countered by Archers",
  "traits": {
   "en": [
    "+ Anti-cavalry specialist",
    "+ Additional damage against Elephants",
    "+ Increased health",
    "- Shield Wall reduces move speed"
   ],
   "de": [
    "+ Anti-Kavallerie-Spezialeinheit",
    "+ Zusätzlicher Schaden gegen Elefanten",
    "+ Verbesserte Gesundheit",
    "- Reduzierte Bewegungsgeschwindigkeit durch Schildmauer"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 80,
   "wood": 10,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 90,
   "popcap": 1,
   "time": 17
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 7,
    "speed": 1.875,
    "range": 0.4425,
    "burst": false,
    "modifiers": [
     {
      "value": 17,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 80,
     "wood": 10,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 7,
      "speed": 1.875,
      "range": 0.4425,
      "burst": false,
      "modifiers": [
       {
        "value": 17,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 105,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 80,
     "wood": 10,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 8,
      "speed": 1.875,
      "range": 0.4425,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 24,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 80,
     "wood": 10,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.875,
      "range": 0.4425,
      "burst": false,
      "modifiers": [
       {
        "value": 23,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 150,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.3,
    "costs": {
     "food": 80,
     "wood": 10,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 17
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.875,
      "range": 0.4425,
      "burst": false,
      "modifiers": [
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "lodya-attack-ship",
  "name": "Lodya Attack Ship",
  "unique": true,
  "civs": [
   "ru"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/lodya-attack-ship-2.png",
  "description": "Ship equipped with broadside ballistae.\n+ Strong against Arrow Ships\n- Lower maneuverability",
  "traits": {
   "en": [
    "+ Strong against Arrow Ships",
    "- Lower maneuverability"
   ],
   "de": [
    "+ Stark gegen Bogenschützenschiffe",
    "- Schlechte Manövrierfähigkeit"
   ]
  },
  "displayClasses": [
   "Springald Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 450,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.375,
  "costs": {
   "food": 110,
   "wood": 200,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 340,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Ballista",
    "type": "ranged",
    "damage": 35,
    "speed": 4.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 45,
      "property": "rangedAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 55,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 450,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.375,
    "costs": {
     "food": 110,
     "wood": 200,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 35,
      "speed": 4.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 45,
        "property": "rangedAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 55,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "lodya-demolition-ship",
  "name": "Lodya Demolition Ship",
  "unique": true,
  "civs": [
   "ru"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/lodya-demolition-ship-2.png",
  "description": "Small ship packed with explosives. Detonates when killed, damaging any units in the area.\n+ The Lodya can be converted to any other type of ship\n- Damage is reduced further from the explosion center\n- No weapons other than self-destruction",
  "traits": {
   "en": [
    "+ The Lodya can be converted to any other type of ship",
    "- Damage is reduced further from the explosion center",
    "- No weapons other than self-destruction"
   ],
   "de": [
    "+ Die Lodya kann in jeden anderen Schiffstyp umgebaut werden",
    "- Schaden nimmt mit der Entfernung vom Explosionszentrum ab",
    "- Keine Waffen außer Selbstzerstörung"
   ]
  },
  "displayClasses": [
   "Incendiary Ship"
  ],
  "classes": [
   "military",
   "naval_fireship",
   "naval_military",
   "naval_unit",
   "ship"
  ],
  "category": "marine",
  "hp": 145,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 2,
  "costs": {
   "food": 0,
   "wood": 80,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 2,
   "time": 15
  },
  "weapons": [
   {
    "name": "Incendiaries",
    "type": "siege",
    "damage": 95,
    "speed": 0.125,
    "range": 1,
    "burst": false,
    "modifiers": [
     {
      "value": 300,
      "property": "siegeAttack",
      "groups": [
       [
        "massive"
       ]
      ]
     },
     {
      "value": 300,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 145,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 2,
    "costs": {
     "food": 0,
     "wood": 80,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 2,
     "time": 15
    },
    "weapons": [
     {
      "name": "Incendiaries",
      "type": "siege",
      "damage": 95,
      "speed": 0.125,
      "range": 1,
      "burst": false,
      "modifiers": [
       {
        "value": 300,
        "property": "siegeAttack",
        "groups": [
         [
          "massive"
         ]
        ]
       },
       {
        "value": 300,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": true,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "lodya-galley",
  "name": "Lodya Galley",
  "unique": true,
  "civs": [
   "ru"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/lodya-galley-2.png",
  "description": "Oared war vessel armed with a crew of archers.\n+ Increased maneuverability\n+ Benefits from ranged damage Blacksmith technology",
  "traits": {
   "en": [
    "+ Increased maneuverability",
    "+ Benefits from ranged damage Blacksmith technology"
   ],
   "de": [
    "+ Erhöhte Manövrierfähigkeit",
    "+ Profitiert von Fernkampfschaden-Schmiedetechnologie"
   ]
  },
  "displayClasses": [
   "Archer Ship"
  ],
  "classes": [
   "archer_ship",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 300,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.75,
  "costs": {
   "food": 80,
   "wood": 150,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 230,
   "popcap": 3,
   "time": 25
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.5,
    "range": 6.5,
    "burst": false,
    "modifiers": [
     {
      "value": 18,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "fireship"
       ]
      ]
     }
    ],
    "burstCount": 5
   }
  ],
  "ages": {
   "2": {
    "hp": 300,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.75,
    "costs": {
     "food": 80,
     "wood": 150,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 3,
     "time": 25
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.5,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "fireship"
         ]
        ]
       }
      ],
      "burstCount": 5
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "longbowman",
  "name": "Longbowman",
  "unique": false,
  "civs": [
   "by",
   "en"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/longbowman-2.png",
  "description": "Cheap long-ranged infantry with good damage vs. unarmored targets.\n+ Long range\n+ Can construct Palings to fend off cavalry charges\n- Slow movement speed\n- Countered by Horsemen\n\nMercenary that can be purchased per 5 units for a total of 525 Olive Oil.\n\nRequires the Western Mercenary Contract.",
  "traits": {
   "en": [
    "+ Long range",
    "+ Can construct Palings to fend off cavalry charges",
    "- Slow movement speed",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hohe Reichweite",
    "+ Kann Pfähle gegen Kavallerie-Sturmangriffe errichten",
    "- Niedrige Bewegungsgeschwindigkeit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "archer",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry",
   "infantry_light"
  ],
  "category": "fernkampf",
  "hp": 70,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 105,
   "silver": 0,
   "total": 105,
   "popcap": 1,
   "time": 75
  },
  "weapons": [
   {
    "name": "Longbow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.625,
    "range": 7,
    "burst": false,
    "modifiers": [
     {
      "value": 6,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 6,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 105,
     "silver": 0,
     "total": 105,
     "popcap": 1,
     "time": 75
    },
    "weapons": [
     {
      "name": "Longbow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.625,
      "range": 7,
      "burst": false,
      "modifiers": [
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 105,
     "silver": 0,
     "total": 105,
     "popcap": 1,
     "time": 75
    },
    "weapons": [
     {
      "name": "Longbow",
      "type": "ranged",
      "damage": 8,
      "speed": 1.625,
      "range": 7,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 105,
     "silver": 0,
     "total": 105,
     "popcap": 1,
     "time": 75
    },
    "weapons": [
     {
      "name": "Longbow",
      "type": "ranged",
      "damage": 9,
      "speed": 1.625,
      "range": 7,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 9,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "longship",
  "name": "Longship",
  "unique": true,
  "civs": [
   "vik"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/longship-2.png",
  "description": "Oared war vessel armed with archers that is also able to transport land units across water.\n+ Increased maneuverability\n+ Each non-Villager loaded increases health by +30 and +1 arrow fired.",
  "traits": {
   "en": [
    "+ Increased maneuverability",
    "+ Each non-Villager loaded increases health by +30 and +1 arrow fired."
   ],
   "de": [
    "+ Bessere Wendigkeit",
    "+ Jeder Nicht-Dorfbewohner an Bord erhöht die Gesundheit um +30 und feuert +1 Pfeile ab."
   ]
  },
  "displayClasses": [
   "Archer Ship"
  ],
  "classes": [
   "archer_ship",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 300,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1.85,
  "costs": {
   "food": 80,
   "wood": 150,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 230,
   "popcap": 3,
   "time": 25
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 6,
    "speed": 1.5,
    "range": 6.5,
    "burst": false,
    "modifiers": [
     {
      "value": 18,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "fireship"
       ]
      ]
     }
    ],
    "burstCount": 5
   }
  ],
  "ages": {
   "2": {
    "hp": 300,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1.85,
    "costs": {
     "food": 80,
     "wood": 150,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 230,
     "popcap": 3,
     "time": 25
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.5,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "fireship"
         ]
        ]
       }
      ],
      "burstCount": 5
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "lord-of-lancaster",
  "name": "Lord of Lancaster",
  "unique": true,
  "civs": [
   "hl"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/lord-of-lancaster-2.png",
  "description": "A powerful Lord of Lancaster, fights effectively and grants nearby military units +5% max health.\n+ High health.\n+ Improves nearby units.\n- Slow movement.\n- Countered by Knights, Lancers, and Crossbowmen.",
  "traits": {
   "en": [
    "+ High health.",
    "+ Improves nearby units.",
    "- Slow movement.",
    "- Countered by Knights, Lancers, and Crossbowmen."
   ],
   "de": [
    "+ Hohe Gesundheit.",
    "+ Verbessert umstehende Einheiten.",
    "- Langsame Bewegungsgeschwindigkeit.",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen."
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "hero",
   "infantry",
   "leader",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 170,
  "armor": {
   "melee": 2,
   "ranged": 2
  },
  "movement": 1.125,
  "costs": {
   "food": 100,
   "wood": 0,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 1,
   "time": 25
  },
  "weapons": [
   {
    "name": "Great Sword",
    "type": "melee",
    "damage": 14,
    "speed": 2.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Sword",
    "type": "melee",
    "damage": 14,
    "speed": 1.375,
    "range": 0.545,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 170,
    "armor": {
     "melee": 2,
     "ranged": 2
    },
    "movement": 1.125,
    "costs": {
     "food": 100,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Great Sword",
      "type": "melee",
      "damage": 14,
      "speed": 2.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Sword",
      "type": "melee",
      "damage": 14,
      "speed": 1.375,
      "range": 0.545,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "man-at-arms",
  "name": "Man-at-Arms",
  "unique": false,
  "civs": [
   "de",
   "en",
   "fr",
   "gol",
   "hr",
   "je",
   "jin",
   "kt",
   "mo",
   "ot",
   "ru",
   "sco",
   "tug"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/man-at-arms-3.png",
  "description": "Tough infantry with good damage.\n+ High armor\n- Slow movement\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ High armor",
    "- Slow movement",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Hoher Rüstungswert",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 100,
  "armor": {
   "melee": 2,
   "ranged": 3
  },
  "movement": 1.125,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 110,
   "popcap": 1,
   "time": 14.65
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 8,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "1": {
    "hp": 100,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 14.65
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 8,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "2": {
    "hp": 120,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 10,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 155,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 180,
    "armor": {
     "melee": 5,
     "ranged": 6
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 110,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 14,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "mangonel",
  "name": "Mangonel",
  "unique": false,
  "civs": [
   "ab",
   "by",
   "de",
   "en",
   "fr",
   "gol",
   "hl",
   "hr",
   "ja",
   "je",
   "kt",
   "ma",
   "mac",
   "mo",
   "od",
   "ot",
   "ru",
   "sco",
   "sen",
   "tug",
   "vik"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/mangonel-3.png",
  "description": "Fires multiple projectiles dealing damage in an area.\n+ Effective against massed units\n- Must be set up to fire",
  "traits": {
   "en": [
    "+ Effective against massed units",
    "- Must be set up to fire"
   ],
   "de": [
    "+ Effektiv gegen Einheitengruppen",
    "- Muss vor Einsatz aufgebaut werden"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 130,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.75,
  "costs": {
   "food": 0,
   "wood": 400,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 3,
   "time": 40
  },
  "weapons": [
   {
    "name": "Mangonel",
    "type": "siege",
    "damage": 10,
    "speed": 6.875,
    "range": 8,
    "burst": false,
    "modifiers": [
     {
      "value": 30,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 30,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 10,
      "property": "siegeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ],
    "burstCount": 3
   }
  ],
  "ages": {
   "3": {
    "hp": 130,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 400,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 3,
     "time": 40
    },
    "weapons": [
     {
      "name": "Mangonel",
      "type": "siege",
      "damage": 10,
      "speed": 6.875,
      "range": 8,
      "burst": false,
      "modifiers": [
       {
        "value": 30,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 30,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 10,
        "property": "siegeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ],
      "burstCount": 3
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "mangudai",
  "name": "Mangudai",
  "unique": false,
  "civs": [
   "by",
   "mo"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/byzantines/mangudai-2.png",
  "description": "Confounding mobile ranged cavalry that can fire at a slower rate while moving.\n+ High rate of fire\n- Low weapon range\n\nMercenary that can be purchased per 3 units for a total of 435 Olive Oil.\n\nThis Mercenary can only be purchased on Mercenary Houses built near a neutral Trade Post that list this unit. The chance of this unit being available on a Trade Post is 20%.",
  "traits": {
   "en": [
    "+ High rate of fire",
    "- Low weapon range"
   ],
   "de": [
    "+ Hohe Feuerrate"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 85,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.5625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 145,
   "silver": 0,
   "total": 145,
   "popcap": 1,
   "time": 80
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 5,
    "speed": 0.875,
    "range": 3.5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 85,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 145,
     "silver": 0,
     "total": 145,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 5,
      "speed": 0.875,
      "range": 3.5,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 105,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 145,
     "silver": 0,
     "total": 145,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 6,
      "speed": 0.875,
      "range": 3.5,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 145,
     "silver": 0,
     "total": 145,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 8,
      "speed": 0.875,
      "range": 3.5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "manjaniq",
  "name": "Manjaniq",
  "unique": true,
  "civs": [
   "ay"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/manjaniq-3.png",
  "description": "Fires multiple projectiles dealing damage in an area.\n+ Effective against massed units\n+ Can use Incendiary projectiles for devastating area damage\n - Must be set up to fire",
  "traits": {
   "en": [
    "+ Effective against massed units",
    "+ Can use Incendiary projectiles for devastating area damage",
    "- Must be set up to fire"
   ],
   "de": [
    "+ Effektiv gegen Einheitengruppen",
    "+ Kann Brandgeschosse für verheerenden Flächenschaden verwenden",
    "- Muss vor Einsatz aufgebaut werden"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 130,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.75,
  "costs": {
   "food": 0,
   "wood": 400,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 3,
   "time": 40
  },
  "weapons": [
   {
    "name": "Mangonel",
    "type": "siege",
    "damage": 10,
    "speed": 6.875,
    "range": 8,
    "burst": false,
    "modifiers": [
     {
      "value": 30,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 30,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 10,
      "property": "siegeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ],
    "burstCount": 3
   }
  ],
  "ages": {
   "3": {
    "hp": 130,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.75,
    "costs": {
     "food": 0,
     "wood": 400,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 3,
     "time": 40
    },
    "weapons": [
     {
      "name": "Mangonel",
      "type": "siege",
      "damage": 10,
      "speed": 6.875,
      "range": 8,
      "burst": false,
      "modifiers": [
       {
        "value": 30,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 30,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 10,
        "property": "siegeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ],
      "burstCount": 3
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "mansa-javelineer",
  "name": "Mansa Javelineer",
  "unique": true,
  "civs": [
   "ma"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/mansa-javelineer-2.png",
  "description": "Ranged infantry effective against other ranged units. Moves faster and deals poison damage.\n+ Anti-ranged specialist\n+ Increased weapon range\n+ Comes with ranged armor\n- Low health\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Anti-ranged specialist",
    "+ Increased weapon range",
    "+ Comes with ranged armor",
    "- Low health"
   ],
   "de": [
    "+ Anti-Fernkampf-Spezialist",
    "+ Erhöhte Waffenreichweite",
    "+ Verfügt über Fernkampfrüstung",
    "- Niedrige Gesundheit"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 70,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.3125,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 22.5
  },
  "weapons": [
   {
    "name": "Javelin",
    "type": "ranged",
    "damage": 8,
    "speed": 2.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "rangedAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.3125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 8,
      "speed": 2.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 4
    },
    "movement": 1.3125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 10,
      "speed": 2.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.3125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 13,
      "speed": 2.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 13,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "mansa-musofadi-warrior",
  "name": "Mansa Musofadi Warrior",
  "unique": true,
  "civs": [
   "ma"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/mansa-musofadi-warrior-2.png",
  "description": "Infantry effective at ambush attacks and countering heavy targets. Has additional melee armor and health.\n+ Can enter stealth\n+ Anti-heavy specialist\n- Low health\n- Countered by Archers\n- Capital Town Centers, Outposts, and Scouts can spot stealth",
  "traits": {
   "en": [
    "+ Can enter stealth",
    "+ Anti-heavy specialist",
    "- Low health",
    "- Countered by Archers"
   ],
   "de": [
    "+ Kann Tarnung nutzen",
    "+ Spezialeinheit gegen schwere Einheiten",
    "- Geringe Gesundheit",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 105,
  "armor": {
   "melee": 4,
   "ranged": 0
  },
  "movement": 1.375,
  "costs": {
   "food": 45,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 75,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Khanda",
    "type": "melee",
    "damage": 9,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 105,
    "armor": {
     "melee": 4,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 45,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 75,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 9,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 125,
    "armor": {
     "melee": 5,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 45,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 75,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 10,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 150,
    "armor": {
     "melee": 6,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 45,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 75,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 13,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "mehter",
  "name": "Mehter",
  "unique": true,
  "civs": [
   "ot"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/mehter-2.png",
  "description": "War drummer that enhances units in an area, except Villagers and Traders.\n+ War drum military enhancements\n+ High movement speed\n- No weapons",
  "traits": {
   "en": [
    "+ War drum military enhancements",
    "+ High movement speed",
    "- No weapons"
   ],
   "de": [
    "+ Militärische Kriegstrommel-Verbesserungen",
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Keine Waffen"
   ]
  },
  "displayClasses": [
   "Light Cavalry"
  ],
  "classes": [
   "cavalry",
   "horse",
   "military"
  ],
  "category": "support",
  "hp": 180,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.875,
  "costs": {
   "food": 100,
   "wood": 0,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 160,
   "popcap": 1,
   "time": 25
  },
  "weapons": [],
  "ages": {
   "2": {
    "hp": 180,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.875,
    "costs": {
     "food": 100,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 160,
     "popcap": 1,
     "time": 25
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "militia-halberdier",
  "name": "Militia Halberdier",
  "unique": true,
  "civs": [
   "ru"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/militia-halberdier-2.png",
  "description": "Light melee infantry equipped with a polearm.\n+ Fast moving\n- Countered by Archers\n- Can't garrison\n- Loses life over time",
  "traits": {
   "en": [
    "+ Fast moving",
    "- Countered by Archers",
    "- Can't garrison",
    "- Loses life over time"
   ],
   "de": [
    "+ Schnelle Bewegung",
    "- Konter: Bogenschützen",
    "- Kann nicht einquartiert werden",
    "- Verliert kontinuierlich Leben"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military",
   "spearman"
  ],
  "category": "infanterie",
  "hp": 85,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.5,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Militia Axe",
    "type": "melee",
    "damage": 6,
    "speed": 1.625,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 85,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Militia Axe",
      "type": "melee",
      "damage": 6,
      "speed": 1.625,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "mohe-tribesman",
  "name": "Mohe Tribesman",
  "unique": true,
  "civs": [
   "jin"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/mohe-tribesman-2.png",
  "description": "Cheap ranged cavalry excellent versus light melee infantry.\n+ Fast\n+ Cheap and quick to produce\n- Weak in melee",
  "traits": {
   "en": [
    "+ Fast",
    "+ Cheap and quick to produce",
    "- Weak in melee"
   ],
   "de": [
    "+ Schnell",
    "+ Günstig und schnell auszubildend",
    "- Schwach im Nahkampf"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 60,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 35,
   "wood": 35,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 70,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 5,
    "speed": 1.625,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 7,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     },
     {
      "value": 1,
      "property": "rangedAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 60,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 35,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 70,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 5,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       },
       {
        "value": 1,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 35,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 70,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 7,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       },
       {
        "value": 1,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 35,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 70,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 8,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 11,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       },
       {
        "value": 1,
        "property": "rangedAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "monk",
  "name": "Monk",
  "unique": false,
  "civs": [
   "by",
   "ch",
   "en",
   "fr",
   "hl",
   "je",
   "jin",
   "kt",
   "mac",
   "vik",
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/monk-3.png",
  "description": "Support unit with no combat capability. Can pick up Relics, convert enemy units, and capture Sacred Sites starting in the Castle Age (III).\n+ Heals friendly units\n- Slow movement speed",
  "traits": {
   "en": [
    "+ Heals friendly units",
    "- Slow movement speed"
   ],
   "de": [
    "+ Heilt verbündete Einheiten",
    "- Bewegt sich langsam"
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 30
  },
  "weapons": [],
  "ages": {
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "mounted-samurai",
  "name": "Mounted Samurai",
  "unique": true,
  "civs": [
   "ja",
   "sen"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/mounted-samurai-3.png",
  "description": "Expensive cavalry with high damage and a powerful charge attack. Comes with the Deflective Armor ability that periodically blocks attacks.\n+ Heavy armor\n+ Deflective Armor recharges out of combat\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Deflective Armor recharges out of combat",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ „Ablenkende Rüstung“ lädt sich außerhalb des Kampfes wieder auf",
    "+ Effektiv im Nahkampf",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 230,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 110,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 250,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Katana",
    "type": "melee",
    "damage": 24,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 36,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 230,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 110,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 250,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Katana",
      "type": "melee",
      "damage": 24,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 36,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 270,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 110,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 250,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Katana",
      "type": "melee",
      "damage": 29,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 43,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "mounted-samurai-levy",
  "name": "Mounted Samurai Levy",
  "unique": false,
  "civs": [
   "sen"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/mounted-samurai-levy-3.png",
  "description": "Expensive cavalry with high damage and a powerful charge attack.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Konter durch Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 230,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Katana",
    "type": "melee",
    "damage": 24,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 36,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 230,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Katana",
      "type": "melee",
      "damage": 24,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 36,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "musofadi-gunner",
  "name": "Musofadi Gunner",
  "unique": true,
  "civs": [
   "ma"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/musofadi-gunner-4.png",
  "description": "Powerful ranged infantry effective at ambush attacks.\n+ Increased movement speed\n+ Can enter stealth\n+ High damage\n- High cost",
  "traits": {
   "en": [
    "+ Increased movement speed",
    "+ Can enter stealth",
    "+ High damage",
    "- High cost"
   ],
   "de": [
    "+ Erhöhte Bewegungsgeschwindigkeit",
    "+ Kann sich tarnen",
    "+ Hoher Schaden",
    "- Hohe Kosten"
   ]
  },
  "displayClasses": [
   "Medium Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 130,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 110,
   "wood": 0,
   "gold": 130,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 41,
    "speed": 2.125,
    "range": 4,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 130,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 110,
     "wood": 0,
     "gold": 130,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 41,
      "speed": 2.125,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "musofadi-warrior",
  "name": "Musofadi Warrior",
  "unique": false,
  "civs": [
   "by",
   "ma"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/musofadi-warrior-2.png",
  "description": "Infantry effective at ambush attacks and countering heavy targets.\n+ Can enter stealth\n+ Anti-heavy specialist\n- Low health\n- Countered by Archers\n- Capital Town Centers, Outposts, and Scouts can spot stealth\n\nMercenary that can be purchased per 5 units for a total of 360 Olive Oil.\n\nThis Mercenary can only be purchased on Mercenary Houses built near a neutral Trade Post that list this unit. The chance of this unit being available on a Trade Post is 20%.",
  "traits": {
   "en": [
    "+ Can enter stealth",
    "+ Anti-heavy specialist",
    "- Low health",
    "- Countered by Archers"
   ],
   "de": [
    "+ Kann Tarnung nutzen",
    "+ Spezialeinheit gegen schwere Einheiten",
    "- Geringe Gesundheit",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 95,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.375,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 72,
   "silver": 0,
   "total": 72,
   "popcap": 1,
   "time": 68
  },
  "weapons": [
   {
    "name": "Khanda",
    "type": "melee",
    "damage": 8,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 72,
     "silver": 0,
     "total": 72,
     "popcap": 1,
     "time": 68
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 8,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 115,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 72,
     "silver": 0,
     "total": 72,
     "popcap": 1,
     "time": 68
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 9,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 72,
     "silver": 0,
     "total": 72,
     "popcap": 1,
     "time": 68
    },
    "weapons": [
     {
      "name": "Khanda",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "meleeAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "naginata-samurai",
  "name": "Naginata Samurai",
  "unique": false,
  "civs": [
   "sen"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/naginata-samurai-1.png",
  "description": "Heavy infantry with good damage and defense.\n+ Heavy armor\n- Slow move speed\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "- Slow move speed",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter durch Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 100,
  "armor": {
   "melee": 2,
   "ranged": 3
  },
  "movement": 1.125,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 20.5
  },
  "weapons": [
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 8,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "1": {
    "hp": 100,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 8,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "2": {
    "hp": 120,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 10,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 155,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 180,
    "armor": {
     "melee": 5,
     "ranged": 6
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 14,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "naginata-samurai-levy",
  "name": "Naginata Samurai Levy",
  "unique": false,
  "civs": [
   "sen"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/naginata-samurai-levy-1.png",
  "description": "Heavy infantry with good damage and defense.\n+ Heavy armor\n- Slow move speed\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "- Slow move speed",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter durch Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 100,
  "armor": {
   "melee": 2,
   "ranged": 3
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 8,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Yumi",
    "type": "ranged",
    "damage": 8,
    "speed": 0.75,
    "range": 6.5,
    "burst": true,
    "modifiers": [
     {
      "value": 4,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 4,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder",
        "infantry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 100,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 8,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Yumi",
      "type": "ranged",
      "damage": 8,
      "speed": 0.75,
      "range": 6.5,
      "burst": true,
      "modifiers": [
       {
        "value": 4,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder",
          "infantry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "nest-of-bees",
  "name": "Nest of Bees",
  "unique": false,
  "civs": [
   "by",
   "ch",
   "jin",
   "mac",
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/nest-of-bees-4.png",
  "description": "Innovative field weapon capable of firing a barrage of rockets to damage defensive positions and clumped enemy troops.\n+ Good area of effect damage against most targets\n- Slowest movement speed\n- Weak if surrounded\n\nMercenary that can be purchased for 600 Olive Oil.",
  "traits": {
   "en": [
    "+ Good area of effect damage against most targets",
    "- Slowest movement speed",
    "- Weak if surrounded"
   ],
   "de": [
    "+ Guter Flächenschaden gegen die meisten Ziele",
    "- Niedrigste Bewegungsgeschwindigkeit",
    "- Schwach bei Umzingelung"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 120,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.8125,
  "costs": {
   "food": 0,
   "wood": 300,
   "gold": 300,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 3,
   "time": 40
  },
  "weapons": [
   {
    "name": "Rocket Arrow",
    "type": "siege",
    "damage": 6,
    "speed": 6.5,
    "range": 7.5,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 2,
      "property": "siegeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     }
    ],
    "burstCount": 7
   }
  ],
  "ages": {
   "3": {
    "hp": 120,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.8125,
    "costs": {
     "food": 0,
     "wood": 300,
     "gold": 300,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 3,
     "time": 40
    },
    "weapons": [
     {
      "name": "Rocket Arrow",
      "type": "siege",
      "damage": 6,
      "speed": 6.5,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 2,
        "property": "siegeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ],
      "burstCount": 7
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "onna-bugeisha",
  "name": "Onna-Bugeisha",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/onna-bugeisha-2.png",
  "description": "Light melee infantry with fast attack speed and long weapon range.\n+ Fast attack speed\n+ Fast move speed\n+ Long weapon range\n- Weak against heavy targets\n- Countered by Archers, Knights",
  "traits": {
   "en": [
    "+ Fast attack speed",
    "+ Fast move speed",
    "+ Long weapon range",
    "- Weak against heavy targets"
   ],
   "de": [
    "+ Schnelle Angriffsgeschwindigkeit",
    "+ Schnelle Bewegungsgeschwindigkeit",
    "+ Waffen mit großer Reichweite",
    "- Schwach gegen schwere Ziele"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 85,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.5,
  "costs": {
   "food": 60,
   "wood": 0,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 80,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 6,
    "speed": 0.9,
    "range": 1,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 85,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 60,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 6,
      "speed": 0.9,
      "range": 1,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 60,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 7,
      "speed": 0.9,
      "range": 1,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 135,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.5,
    "costs": {
     "food": 60,
     "wood": 0,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 8,
      "speed": 0.9,
      "range": 1,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "onna-musha",
  "name": "Onna-Musha",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/onna-musha-3.png",
  "description": "Highly mobile ranged cavalry effective against heavy units.\n+ Fast move speed\n+ Long weapon range\n+ Bonus damage vs. heavy units\n- Weak vs ranged units",
  "traits": {
   "en": [
    "+ Fast move speed",
    "+ Long weapon range",
    "+ Bonus damage vs. heavy units",
    "- Weak vs ranged units"
   ],
   "de": [
    "+ Schnelle Bewegungsgeschwindigkeit",
    "+ Große Waffenreichweite",
    "+ Bonusschaden gegen schwere Einheiten",
    "- Schwach gegen Fernkampfeinheiten"
   ]
  },
  "displayClasses": [
   "Light Ranged Cavalry"
  ],
  "classes": [
   "archer",
   "cavalry",
   "cavalry_archer",
   "horse",
   "military",
   "ranged"
  ],
  "category": "kavallerie",
  "hp": 80,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 140,
   "popcap": 1,
   "time": 24
  },
  "weapons": [
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 10,
    "speed": 2.125,
    "range": 5.5,
    "burst": false,
    "modifiers": [
     {
      "value": 9,
      "property": "rangedAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 10,
      "speed": 2.125,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 13,
      "speed": 2.125,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "ozutsu",
  "name": "Ozutsu",
  "unique": true,
  "civs": [
   "ja",
   "sen"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/ozutsu-4.png",
  "description": "Ranged infantry equipped with a huge gunpowder weapon that has good weapon range, siege, and splash damage.\n+ Anti-building\n+ Area damage\n- Slow move speed\n- Slow attack speed\n- Countered by Horsemen and Crossbowmen",
  "traits": {
   "en": [
    "+ Anti-building",
    "+ Area damage",
    "- Slow move speed",
    "- Slow attack speed"
   ],
   "de": [
    "+ Anti-Gebäude",
    "+ Flächenschaden",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Langsame Angriffsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Heavy Ranged Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "heavy",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 140,
  "armor": {
   "melee": 0,
   "ranged": 2
  },
  "movement": 1,
  "costs": {
   "food": 85,
   "wood": 0,
   "gold": 155,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Ozutsu",
    "type": "ranged",
    "damage": 24,
    "speed": 4.75,
    "range": 5.5,
    "burst": false,
    "modifiers": [
     {
      "value": 80,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 2
    },
    "movement": 1,
    "costs": {
     "food": 85,
     "wood": 0,
     "gold": 155,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Ozutsu",
      "type": "ranged",
      "damage": 24,
      "speed": 4.75,
      "range": 5.5,
      "burst": false,
      "modifiers": [
       {
        "value": 80,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 160,
    "armor": {
     "melee": 0,
     "ranged": 4
    },
    "movement": 1,
    "costs": {
     "food": 85,
     "wood": 0,
     "gold": 155,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Ozutsu",
      "type": "ranged",
      "damage": 28,
      "speed": 4.75,
      "range": 6.5,
      "burst": false,
      "modifiers": [
       {
        "value": 130,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "palace-guard",
  "name": "Palace Guard",
  "unique": true,
  "civs": [
   "ch",
   "zx"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/palace-guard-3.png",
  "description": "Tough infantry with good damage. Move faster than Men-At-Arms, but with reduced armor.\n+ Heavy armor\n- Countered by Knights, Lancers, and Crossbowmen.",
  "traits": {
   "en": [
    "+ Heavy armor",
    "- Countered by Knights, Lancers, and Crossbowmen."
   ],
   "de": [
    "+ Schwere Rüstung",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 130,
  "armor": {
   "melee": 3,
   "ranged": 2
  },
  "movement": 1.375,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 25,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 115,
   "popcap": 1,
   "time": 20.5
  },
  "weapons": [
   {
    "name": "Guandao",
    "type": "melee",
    "damage": 9,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 130,
    "armor": {
     "melee": 3,
     "ranged": 2
    },
    "movement": 1.375,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 25,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Guandao",
      "type": "melee",
      "damage": 9,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 155,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.375,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 25,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Guandao",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 180,
    "armor": {
     "melee": 4,
     "ranged": 5
    },
    "movement": 1.375,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 25,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 115,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Guandao",
      "type": "melee",
      "damage": 14,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "pikeman",
  "name": "Pikeman",
  "unique": true,
  "civs": [
   "sco"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/pikeman-1.png",
  "description": "Infantry equipped with a long pike, best used against mounted units.\n+ Increased weapon range\n+ Anti-cavalry specialist\n+ Additional damage against Elephants\n- Countered by Archers",
  "traits": {
   "en": [
    "+ Increased weapon range",
    "+ Anti-cavalry specialist",
    "+ Additional damage against Elephants",
    "- Countered by Archers"
   ],
   "de": [
    "+ Erhöhte Waffenreichweite",
    "+ Anti-Kavallerie-Spezialeinheit",
    "+ Zusätzlicher Schaden bei Elefanten",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military",
   "spearman"
  ],
  "category": "infanterie",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 60,
   "wood": 25,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 85,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 7,
    "speed": 1.875,
    "range": 0.8,
    "burst": false,
    "modifiers": [
     {
      "value": 17,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 25,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 85,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 7,
      "speed": 1.875,
      "range": 0.8,
      "burst": false,
      "modifiers": [
       {
        "value": 17,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 100,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 25,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 85,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 8,
      "speed": 1.875,
      "range": 0.8,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 24,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 25,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 85,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.875,
      "range": 0.8,
      "burst": false,
      "modifiers": [
       {
        "value": 23,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.3,
    "costs": {
     "food": 60,
     "wood": 25,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 85,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.875,
      "range": 0.8,
      "burst": false,
      "modifiers": [
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "prelate",
  "name": "Prelate",
  "unique": true,
  "civs": [
   "hr",
   "od"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/prelate-1.png",
  "description": "Support unit with no combat capability. Automatically inspires Villagers to greatly improve their gather rate. Can pick up Relics, convert enemy units, and capture Sacred Sites starting in the Castle Age (III).\n+ Heals friendly units\n- Low health",
  "traits": {
   "en": [
    "+ Heals friendly units",
    "- Low health"
   ],
   "de": [
    "+ Heilt verbündete Einheiten",
    "- Niedrige TP"
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 100,
   "popcap": 1,
   "time": 20
  },
  "weapons": [],
  "ages": {
   "1": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 100,
     "popcap": 1,
     "time": 20
    },
    "weapons": []
   },
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 100,
     "popcap": 1,
     "time": 20
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "raider-elephant",
  "name": "Raider Elephant",
  "unique": true,
  "civs": [
   "tug"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/raider-elephant-2.png",
  "description": "Fast elephant effective at raiding, flanking, and countering ranged units. Can use the Trample ability to bypass any unit to deal damage in an area.\n+ High health\n+ Fast movement speed\n+ Charges longer distances\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ High health",
    "+ Fast movement speed",
    "+ Charges longer distances",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Gesundheit",
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Lädt über größere Entfernungen auf",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Cavalry",
   "Elephant"
  ],
  "classes": [
   "armored",
   "cavalry",
   "elephant",
   "melee",
   "military",
   "war_elephant"
  ],
  "category": "kavallerie",
  "hp": 225,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.6,
  "costs": {
   "food": 180,
   "wood": 40,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 220,
   "popcap": 2,
   "time": 25
  },
  "weapons": [
   {
    "name": "Tusks",
    "type": "melee",
    "damage": 16,
    "speed": 2.375,
    "range": 0.75,
    "burst": false,
    "modifiers": [
     {
      "value": 16,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 16,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 225,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.6,
    "costs": {
     "food": 180,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 2,
     "time": 25
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 16,
      "speed": 2.375,
      "range": 0.75,
      "burst": false,
      "modifiers": [
       {
        "value": 16,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 16,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 275,
    "armor": {
     "melee": 1,
     "ranged": 4
    },
    "movement": 1.6,
    "costs": {
     "food": 180,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 2,
     "time": 25
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 21,
      "speed": 2.375,
      "range": 0.75,
      "burst": false,
      "modifiers": [
       {
        "value": 21,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 21,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 380,
    "armor": {
     "melee": 1,
     "ranged": 5
    },
    "movement": 1.6,
    "costs": {
     "food": 180,
     "wood": 40,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 220,
     "popcap": 2,
     "time": 25
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 26,
      "speed": 2.375,
      "range": 0.75,
      "burst": false,
      "modifiers": [
       {
        "value": 26,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 26,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "ribauldequin",
  "name": "Ribauldequin",
  "unique": false,
  "civs": [
   "en",
   "fr",
   "hl",
   "ja",
   "je",
   "ot",
   "sco"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/ribauldequin-4.png",
  "description": "Five-barreled gunpowder weapon effective against massed units. Deals little damage to buildings.\n+ Can hit multiple targets in a single volley\n- Short range\n- Low ranged armor",
  "traits": {
   "en": [
    "+ Can hit multiple targets in a single volley",
    "- Short range",
    "- Low ranged armor"
   ],
   "de": [
    "+ Kann mit einer Salve mehrere Ziele treffen",
    "- Kurze Reichweite",
    "- Schwache Fernkampfrüstung"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 215,
  "armor": {
   "melee": 10,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 35
  },
  "movement": 0.875,
  "costs": {
   "food": 0,
   "wood": 350,
   "gold": 500,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 850,
   "popcap": 3,
   "time": 45
  },
  "weapons": [
   {
    "name": "Ribauldequin",
    "type": "ranged",
    "damage": 42,
    "speed": 5.25,
    "range": 3.75,
    "burst": false,
    "modifiers": [],
    "burstCount": 12
   }
  ],
  "ages": {
   "4": {
    "hp": 215,
    "armor": {
     "melee": 10,
     "ranged": 0
    },
    "movement": 0.875,
    "costs": {
     "food": 0,
     "wood": 350,
     "gold": 500,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 850,
     "popcap": 3,
     "time": 45
    },
    "weapons": [
     {
      "name": "Ribauldequin",
      "type": "ranged",
      "damage": 42,
      "speed": 5.25,
      "range": 3.75,
      "burst": false,
      "modifiers": [],
      "burstCount": 12
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 35
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "riddari",
  "name": "Riddari",
  "unique": true,
  "civs": [
   "mac"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/riddari-3.png",
  "description": "Cavalry with high damage and melee armor. Has an ability to throw axes from range.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Varangian Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 230,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.7,
  "costs": {
   "food": 130,
   "wood": 0,
   "gold": 110,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 24,
    "speed": 1.375,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Throwing Axe",
    "type": "melee",
    "damage": 15,
    "speed": 1.75,
    "range": 3.25,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 230,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.7,
    "costs": {
     "food": 130,
     "wood": 0,
     "gold": 110,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 24,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Throwing Axe",
      "type": "melee",
      "damage": 15,
      "speed": 1.75,
      "range": 3.25,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 270,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.7,
    "costs": {
     "food": 130,
     "wood": 0,
     "gold": 110,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 29,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Throwing Axe",
      "type": "melee",
      "damage": 18,
      "speed": 1.75,
      "range": 3.25,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "royal-cannon",
  "name": "Royal Cannon",
  "unique": true,
  "civs": [
   "fr",
   "je"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/royal-cannon-3.png",
  "description": "Most powerful siege cannon. Excellent against buildings or any stubborn targets.\n+ Bonus damage to buildings",
  "traits": {
   "en": [
    "+ Bonus damage to buildings"
   ],
   "de": [
    "+ Bonusschaden gegen Gebäude"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 190,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 85
  },
  "movement": 0.875,
  "costs": {
   "food": 0,
   "wood": 300,
   "gold": 450,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 750,
   "popcap": 3,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 60,
    "speed": 5.375,
    "range": 10,
    "burst": false,
    "modifiers": [
     {
      "value": 500,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     },
     {
      "value": 450,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 55,
      "property": "siegeAttack",
      "groups": [
       [
        "infantry"
       ]
      ]
     },
     {
      "value": 55,
      "property": "siegeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 190,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.875,
    "costs": {
     "food": 0,
     "wood": 300,
     "gold": 450,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 750,
     "popcap": 3,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 60,
      "speed": 5.375,
      "range": 10,
      "burst": false,
      "modifiers": [
       {
        "value": 500,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       },
       {
        "value": 450,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 55,
        "property": "siegeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       },
       {
        "value": 55,
        "property": "siegeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 85
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "royal-knight",
  "name": "Royal Knight",
  "unique": false,
  "civs": [
   "by",
   "fr",
   "je"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/royal-knight-2.png",
  "description": "Gain bonus damage for 5 seconds after charging. Effective against most units.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen\n\nMercenary that can be purchased per 2 units for a total of 460 Olive Oil.\n\nThis Mercenary can only be purchased on Mercenary Houses built near a neutral Trade Post that list this unit. The chance of this unit being available on a Trade Post is 20%.",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Gekontert durch Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 190,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 19,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 190,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 19,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 230,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 24,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 270,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 29,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "royal-ribauldequin",
  "name": "Royal Ribauldequin",
  "unique": true,
  "civs": [
   "fr",
   "je"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/royal-ribauldequin-3.png",
  "description": "Five-barreled gunpowder weapon effective against massed units. Deals little damage to buildings.\n+ Can hit multiple targets in a single volley\n+ Can Fortify to deploy Palings and gain range\n- Short range\n- Low ranged armor",
  "traits": {
   "en": [
    "+ Can hit multiple targets in a single volley",
    "+ Can Fortify to deploy Palings and gain range",
    "- Short range",
    "- Low ranged armor"
   ],
   "de": [
    "+ Kann mit einer Salve mehrere Ziele treffen",
    "+ Kann befestigt werden, um Pfähle zu errichten und die Reichweite zu erhöhen"
   ]
  },
  "displayClasses": [
   "Siege",
   "Gunpowder"
  ],
  "classes": [
   "gunpowder",
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 215,
  "armor": {
   "melee": 10,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 35
  },
  "movement": 0.875,
  "costs": {
   "food": 0,
   "wood": 350,
   "gold": 375,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 725,
   "popcap": 3,
   "time": 45
  },
  "weapons": [
   {
    "name": "Ribauldequin",
    "type": "ranged",
    "damage": 42,
    "speed": 5.25,
    "range": 3.75,
    "burst": false,
    "modifiers": [],
    "burstCount": 12
   }
  ],
  "ages": {
   "3": {
    "hp": 215,
    "armor": {
     "melee": 10,
     "ranged": 0
    },
    "movement": 0.875,
    "costs": {
     "food": 0,
     "wood": 350,
     "gold": 375,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 725,
     "popcap": 3,
     "time": 45
    },
    "weapons": [
     {
      "name": "Ribauldequin",
      "type": "ranged",
      "damage": 42,
      "speed": 5.25,
      "range": 3.75,
      "burst": false,
      "modifiers": [],
      "burstCount": 12
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 35
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": true,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "rus-tribute",
  "name": "Rus Tribute",
  "unique": false,
  "civs": [
   "gol"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/rus-tribute-3.png",
  "description": "Rus heavy infantry called into service by the Golden Horde.\n+ Faster than other heavy infantry\n+ Faster attack speed\n+ Additional damage against cavalry\n- Less armored\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ Faster than other heavy infantry",
    "+ Faster attack speed",
    "+ Additional damage against cavalry",
    "- Less armored"
   ],
   "de": [
    "+ Schneller als andere schwere Infanterieeinheiten.",
    "+ Höhere Angriffsgeschwindigkeit",
    "+ Zusätzlicher Schaden gegen Kavallerie",
    "- Weniger stark gepanzert"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 200,
  "armor": {
   "melee": 2,
   "ranged": 3
  },
  "movement": 1.25,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 5
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 12,
    "speed": 1.125,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 200,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 5
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 12,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 230,
    "armor": {
     "melee": 3,
     "ranged": 4
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Bardiche",
      "type": "melee",
      "damage": 16,
      "speed": 1.125,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "samurai",
  "name": "Samurai",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/samurai-1.png",
  "description": "Heavy infantry with good damage and defense. Comes with the Deflective Armor ability that periodically blocks attacks.\n+ Heavy armor\n+ Deflective Armor recharges out of combat\n- Slow move speed\n- Countered by Knights, Lancers, and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Deflective Armor recharges out of combat",
    "- Slow move speed",
    "- Countered by Knights, Lancers, and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ „Ablenkende Rüstung“ lädt sich außerhalb des Kampfes auf",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter: Ritter, Lanzenreiter und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 100,
  "armor": {
   "melee": 2,
   "ranged": 3
  },
  "movement": 1.125,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 20
  },
  "weapons": [
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 8,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "1": {
    "hp": 100,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 8,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "2": {
    "hp": 120,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 10,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 155,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 180,
    "armor": {
     "melee": 5,
     "ranged": 6
    },
    "movement": 1.125,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 14,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "scholar",
  "name": "Scholar",
  "unique": true,
  "civs": [
   "de"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/scholar-2.png",
  "description": "Support unit with no combat capability. Can be garrisoned in a Mosque or Madrasa to research technology more quickly. Can pick up Relics, convert enemy units, and capture Sacred Sites starting in the Castle Age (III).\n+ Heals friendly units\n- Low health",
  "traits": {
   "en": [
    "+ Heals friendly units",
    "- Low health"
   ],
   "de": [
    "+ Heilt verbündete Einheiten",
    "- Niedrige TP"
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 135,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 135,
   "popcap": 1,
   "time": 30
  },
  "weapons": [],
  "ages": {
   "2": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 135,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 135,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "scout",
  "name": "Scout",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "by",
   "ch",
   "de",
   "en",
   "fr",
   "gol",
   "hl",
   "hr",
   "ja",
   "je",
   "jin",
   "kt",
   "ma",
   "mac",
   "mo",
   "od",
   "ot",
   "ru",
   "sco",
   "sen",
   "tug",
   "vik",
   "zx"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/scout-1.png",
  "description": "Lightly armed cavalry effective at exploring the world, hunting wildlife, and herding Sheep.\n+ Able to see into Stealth Forests\n+ Health regeneration\n+ High movement speed\n- Very weak in combat",
  "traits": {
   "en": [
    "+ Able to see into Stealth Forests",
    "+ Health regeneration",
    "+ High movement speed",
    "- Very weak in combat"
   ],
   "de": [
    "+ Kann Waldtarnung sehen",
    "+ Gesundheitsregeneration",
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Sehr schwach im Kampf"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "horse",
   "melee",
   "military",
   "military_cavalry",
   "scout"
  ],
  "category": "kavallerie",
  "hp": 110,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 65,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 65,
   "popcap": 1,
   "time": 23
  },
  "weapons": [
   {
    "name": "Short Sword",
    "type": "melee",
    "damage": 1,
    "speed": 2,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "scout"
       ]
      ]
     },
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 65,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 65,
     "popcap": 1,
     "time": 23
    },
    "weapons": [
     {
      "name": "Short Sword",
      "type": "melee",
      "damage": 1,
      "speed": 2,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "scout"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "serjeant",
  "name": "Serjeant",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/serjeant-2.png",
  "description": "Sturdy infantry that throws axes which deal melee damage from range.\n+ Strong versus melee units\n- Weak versus ranged units",
  "traits": {
   "en": [
    "+ Strong versus melee units",
    "- Weak versus ranged units"
   ],
   "de": [
    "+ Stark gegen Nahkampfeinheiten",
    "- Schwach gegen Fernkampfeinheiten"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 105,
  "armor": {
   "melee": 4,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 70,
   "wood": 0,
   "gold": 50,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 20.5
  },
  "weapons": [
   {
    "name": "Throwing Axe",
    "type": "melee",
    "damage": 10,
    "speed": 2,
    "range": 4,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 105,
    "armor": {
     "melee": 4,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 70,
     "wood": 0,
     "gold": 50,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Throwing Axe",
      "type": "melee",
      "damage": 10,
      "speed": 2,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 145,
    "armor": {
     "melee": 5,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 70,
     "wood": 0,
     "gold": 50,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Throwing Axe",
      "type": "melee",
      "damage": 12,
      "speed": 2,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 165,
    "armor": {
     "melee": 6,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 70,
     "wood": 0,
     "gold": 50,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 20.5
    },
    "weapons": [
     {
      "name": "Throwing Axe",
      "type": "melee",
      "damage": 14,
      "speed": 2,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "shaman",
  "name": "Shaman",
  "unique": false,
  "civs": [
   "gol",
   "mo"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/shaman-3.png",
  "description": "Support unit with no combat capability. Can pick up Relics, convert enemy units, and capture Sacred Sites.\n+ Heals friendly units\n- Slow movement speed",
  "traits": {
   "en": [
    "+ Heals friendly units",
    "- Slow movement speed"
   ],
   "de": [
    "+ Heilt verbündete Einheiten",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 30
  },
  "weapons": [],
  "ages": {
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "shaolin-monk",
  "name": "Shaolin Monk",
  "unique": true,
  "civs": [
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/shaolin-monk-3.png",
  "description": "Monk with strong combat capabilities.\n+ Strong against ranged units \n+ Can heal themselves\n- Cannot heal others",
  "traits": {
   "en": [
    "+ Strong against ranged units",
    "+ Can heal themselves",
    "- Cannot heal others"
   ],
   "de": [
    "+ Effektiv gegen Fernkampfeinheiten",
    "+ Kann sich selbst heilen",
    "- Kann andere nicht heilen"
   ]
  },
  "displayClasses": [
   "Battle Monk"
  ],
  "classes": [
   "infantry",
   "melee_infantry",
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 170,
  "armor": {
   "melee": 2,
   "ranged": 0
  },
  "movement": 1.1875,
  "costs": {
   "food": 200,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 200,
   "popcap": 1,
   "time": 20
  },
  "weapons": [
   {
    "name": "Bo Staff",
    "type": "melee",
    "damage": 15,
    "speed": 0.75,
    "range": 0.3325,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 170,
    "armor": {
     "melee": 2,
     "ranged": 0
    },
    "movement": 1.1875,
    "costs": {
     "food": 200,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 200,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Bo Staff",
      "type": "melee",
      "damage": 15,
      "speed": 0.75,
      "range": 0.3325,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "shield-maiden",
  "name": "Shield Maiden",
  "unique": true,
  "civs": [
   "vik"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/shield-maiden-2.png",
  "description": "Heavy ranged unit that has +2 damage and +25% move speed when near allied buildings. \n+ High armor\n+ High health\n+ Provides +2 armor to nearby Villagers\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High armor",
    "+ High health",
    "+ Provides +2 armor to nearby Villagers",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Starke Gesundheit",
    "+ Gewährt Dorfbewohnern in der Nähe +2 Rüstung",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Heavy Ranged Infantry"
  ],
  "classes": [
   "heavy",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 100,
  "armor": {
   "melee": 2,
   "ranged": 3
  },
  "movement": 1,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 130,
   "popcap": 1,
   "time": 13
  },
  "weapons": [
   {
    "name": "Javelin",
    "type": "ranged",
    "damage": 8,
    "speed": 2.125,
    "range": 5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 100,
    "armor": {
     "melee": 2,
     "ranged": 3
    },
    "movement": 1,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 130,
     "popcap": 1,
     "time": 13
    },
    "weapons": [
     {
      "name": "Javelin",
      "type": "ranged",
      "damage": 8,
      "speed": 2.125,
      "range": 5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "shinobi",
  "name": "Shinobi",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/shinobi-2.png",
  "description": "Melee infantry that specializes in scouting, sabotage, and assassination.\n+ Disguise as enemy Villagers\n+ Bonus damage vs. melee\n+ Health regeneration\n- Capital Town Centers, Outposts, and Scouts can spot disguises\n\nHeals passively.",
  "traits": {
   "en": [
    "+ Disguise as enemy Villagers",
    "+ Bonus damage vs. melee",
    "+ Health regeneration",
    "- Capital Town Centers, Outposts, and Scouts can spot disguises"
   ],
   "de": [
    "+ Kann sich als feindliche Dorfbewohner verkleiden",
    "+ Bonusschaden gegen Nahkampf",
    "+ Gesundheitsregeneration"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 80,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.375,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 20
  },
  "weapons": [
   {
    "name": "Wakizashi",
    "type": "melee",
    "damage": 20,
    "speed": 1.25,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 5,
      "property": "meleeAttack",
      "groups": [
       [
        "melee"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 20
    },
    "weapons": [
     {
      "name": "Wakizashi",
      "type": "melee",
      "damage": 20,
      "speed": 1.25,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "melee"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "shinto-priest",
  "name": "Shinto Priest",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/shinto-priest-3.png",
  "description": "Support unit with unique privileges to hold and deposit Yorishiro into buildings. Can pick up Relics, convert enemy units, and capture Sacred Sites.\n+ Yorishiro provide unique bonuses\n+ Heals friendly units\n- Slow move speed",
  "traits": {
   "en": [
    "+ Yorishiro provide unique bonuses",
    "+ Heals friendly units",
    "- Slow move speed"
   ],
   "de": [
    "+ Yorishiro bieten einzigartige Boni",
    "+ Heilt befreundete Einheiten",
    "- Bewegt sich langsam"
   ]
  },
  "displayClasses": [
   "Religious"
  ],
  "classes": [
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 150,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 150,
   "popcap": 1,
   "time": 30
  },
  "weapons": [],
  "ages": {
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 150,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 150,
     "popcap": 1,
     "time": 30
    },
    "weapons": []
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "siege-tower",
  "name": "Siege Tower",
  "unique": false,
  "civs": [
   "by",
   "ch",
   "de",
   "en",
   "fr",
   "gol",
   "hl",
   "hr",
   "ja",
   "je",
   "jin",
   "kt",
   "ma",
   "mac",
   "mo",
   "od",
   "ot",
   "ru",
   "sco",
   "sen",
   "tug",
   "zx"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/siege-tower-3.png",
  "description": "Tall infantry transport with no combat capability. Allows garrisoned infantry to be unloaded directly onto Stone Walls.\n+ High ranged armor\n- Cannot attack\n- Slow movement speed",
  "traits": {
   "en": [
    "+ High ranged armor",
    "- Cannot attack",
    "- Slow movement speed"
   ],
   "de": [
    "+ Starke Fernkampfrüstung",
    "- Kann nicht angreifen",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 480,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 95
  },
  "movement": 0.8125,
  "costs": {
   "food": 0,
   "wood": 125,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 125,
   "popcap": 1,
   "time": 30
  },
  "weapons": [],
  "ages": {
   "2": {
    "hp": 480,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.8125,
    "costs": {
     "food": 0,
     "wood": 125,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 125,
     "popcap": 1,
     "time": 30
    },
    "weapons": [],
    "resistance": {
     "melee": 0,
     "ranged": 95
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "sipahi",
  "name": "Sipahi",
  "unique": false,
  "civs": [
   "by",
   "ot"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/sipahi-2.png",
  "description": "Fast cavalry effective at raiding, flanking, and countering ranged units. Can gain attack speed at the cost of melee defense.\n+ High movement speed\n+ Strong against ranged units\n- Weak against melee units\n- Countered by Spearmen\n\nMercenary that can be purchased per 3 units for a total of 465 Olive Oil.\n\nThis Mercenary can only be purchased on Mercenary Houses built near a neutral Trade Post that list this unit. The chance of this unit being available on a Trade Post is 20%.",
  "traits": {
   "en": [
    "+ High movement speed",
    "+ Strong against ranged units",
    "- Weak against melee units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Stark gegen Fernkampfeinheiten",
    "- Schwach gegen Nahkampfeinheiten",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military"
  ],
  "category": "kavallerie",
  "hp": 145,
  "armor": {
   "melee": 0,
   "ranged": 2
  },
  "movement": 1.75,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 155,
   "silver": 0,
   "total": 155,
   "popcap": 1,
   "time": 80
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 12,
    "speed": 1.75,
    "range": 0.6,
    "burst": false,
    "modifiers": [
     {
      "value": 12,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 9,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 145,
    "armor": {
     "melee": 0,
     "ranged": 2
    },
    "movement": 1.75,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 155,
     "silver": 0,
     "total": 155,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 12,
      "speed": 1.75,
      "range": 0.6,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 175,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.75,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 155,
     "silver": 0,
     "total": 155,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 15,
      "speed": 1.75,
      "range": 0.6,
      "burst": false,
      "modifiers": [
       {
        "value": 15,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 11,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 210,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.75,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 155,
     "silver": 0,
     "total": 155,
     "popcap": 1,
     "time": 80
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 18,
      "speed": 1.75,
      "range": 0.6,
      "burst": false,
      "modifiers": [
       {
        "value": 18,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "sk-ne-crossbowmen",
  "name": "Skåne Crossbowmen",
  "unique": true,
  "civs": [
   "vik"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/sk-ne-crossbowmen-1.png",
  "description": "High damage ranged unit best against heavy targets. Lower cost but with reduced damage and health. \n+ Anti-heavy specialist\n- Low health\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Anti-heavy specialist",
    "- Low health",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Spezialeinheit gegen schwere Einheiten",
    "- Niedrige Gesundheit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "crossbowman",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 75,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 75,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 105,
   "popcap": 1,
   "time": 2
  },
  "weapons": [
   {
    "name": "Crossbow",
    "type": "ranged",
    "damage": 9,
    "speed": 2.125,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 9,
      "property": "rangedAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 75,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 105,
     "popcap": 1,
     "time": 2
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 9,
      "speed": 2.125,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 85,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 105,
     "popcap": 1,
     "time": 19.5
    },
    "weapons": [
     {
      "name": "Crossbow",
      "type": "ranged",
      "damage": 12,
      "speed": 2.125,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 11,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "sofa",
  "name": "Sofa",
  "unique": true,
  "civs": [
   "ma"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/sofa-2.png",
  "description": "Cheaper heavy cavalry for reduced health and armor.\n+ High movement speed\n+ Cheaper cost\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ High movement speed",
    "+ Cheaper cost",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Günstigere Kosten",
    "+ Stark im Nahkampf",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "heavy",
   "horse",
   "melee",
   "military"
  ],
  "category": "kavallerie",
  "hp": 160,
  "armor": {
   "melee": 2,
   "ranged": 2
  },
  "movement": 1.725,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 60,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 180,
   "popcap": 1,
   "time": 26
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 17,
    "speed": 1.625,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 2,
      "property": "meleeAttack",
      "groups": [
       [
        "infantry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 160,
    "armor": {
     "melee": 2,
     "ranged": 2
    },
    "movement": 1.725,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 180,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 17,
      "speed": 1.625,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 2,
        "property": "meleeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 195,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.725,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 180,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 20,
      "speed": 1.625,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 230,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.725,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 60,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 180,
     "popcap": 1,
     "time": 26
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 25,
      "speed": 1.625,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "infantry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "spearman",
  "name": "Spearman",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "ch",
   "de",
   "en",
   "fr",
   "gol",
   "hl",
   "hr",
   "ja",
   "je",
   "jin",
   "kt",
   "mo",
   "ot",
   "ru",
   "sen",
   "tug",
   "zx"
  ],
  "minAge": 1,
  "icon": "https://data.aoe4world.com/images/units/spearman-1.png",
  "description": "Infantry best used against mounted units.\n+ Anti-cavalry specialist\n+ Additional damage against Elephants\n- Weak against heavy infantry\n- Countered by Archers",
  "traits": {
   "en": [
    "+ Anti-cavalry specialist",
    "+ Additional damage against Elephants",
    "- Weak against heavy infantry",
    "- Countered by Archers"
   ],
   "de": [
    "+ Anti-Kavallerie-Spezialeinheit",
    "+ Zusätzlicher Schaden bei Elefanten",
    "- Schwach gegen schwere Infanterie",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military",
   "spearman"
  ],
  "category": "infanterie",
  "hp": 80,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 60,
   "wood": 20,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 80,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 7,
    "speed": 1.875,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 17,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "1": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 7,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 17,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "2": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 8,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 24,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 60,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 23,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 140,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.3,
    "costs": {
     "food": 60,
     "wood": 20,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 28,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "spearman-levy",
  "name": "Spearman Levy",
  "unique": false,
  "civs": [
   "sen"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/spearman-levy-1.png",
  "description": "Infantry best used against mounted units.\n+ Anti-cavalry specialist\n+ Additional damage against Elephants\n- Weak against heavy infantry\n- Countered by Archers",
  "traits": {
   "en": [
    "+ Anti-cavalry specialist",
    "+ Additional damage against Elephants",
    "- Weak against heavy infantry",
    "- Countered by Archers"
   ],
   "de": [
    "+ Anti-Kavallerie-Spezialeinheit",
    "+ Zusätzlicher Schaden bei Elefanten",
    "- Schwach gegen schwere Infanterie",
    "- Konter: Bogenschützen"
   ]
  },
  "displayClasses": [
   "Light Melee Infantry"
  ],
  "classes": [
   "infantry",
   "infantry_light",
   "light_melee_infantry",
   "melee",
   "melee_infantry",
   "military",
   "spearman"
  ],
  "category": "infanterie",
  "hp": 80,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.25,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 7,
    "speed": 1.875,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 17,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 3,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 20,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.25,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 7,
      "speed": 1.875,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 17,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 20,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": true,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "springald",
  "name": "Springald",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "by",
   "ch",
   "de",
   "en",
   "fr",
   "gol",
   "hl",
   "hr",
   "ja",
   "je",
   "kt",
   "ma",
   "mac",
   "mo",
   "od",
   "ot",
   "ru",
   "sco",
   "sen",
   "vik",
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/springald-3.png",
  "description": "Anti-unit siege weapon. Fires bolts that pierce multiple units.\n+ Does not require setup to fire\n+ Bonus damage vs. melee infantry\n- Trivial damage vs. buildings",
  "traits": {
   "en": [
    "+ Does not require setup to fire",
    "+ Bonus damage vs. melee infantry",
    "- Trivial damage vs. buildings"
   ],
   "de": [
    "+ Muss zum Abfeuern nicht erst aufgebaut werden",
    "+ Bonusschaden gegen Nahkampfinfanterie",
    "- Minimaler Schaden gegen Gebäude"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 85,
  "armor": {
   "melee": 3,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 55
  },
  "movement": 0.875,
  "costs": {
   "food": 0,
   "wood": 150,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 250,
   "popcap": 2,
   "time": 20
  },
  "weapons": [
   {
    "name": "Springald",
    "type": "ranged",
    "damage": 15,
    "speed": 3.125,
    "range": 7.5,
    "burst": false,
    "modifiers": [
     {
      "value": 12,
      "property": "rangedAttack",
      "groups": [
       [
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 65,
      "property": "rangedAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 85,
    "armor": {
     "melee": 3,
     "ranged": 0
    },
    "movement": 0.875,
    "costs": {
     "food": 0,
     "wood": 150,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 250,
     "popcap": 2,
     "time": 20
    },
    "weapons": [
     {
      "name": "Springald",
      "type": "ranged",
      "damage": 15,
      "speed": 3.125,
      "range": 7.5,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "rangedAttack",
        "groups": [
         [
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 65,
        "property": "rangedAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 55
    }
   }
  },
  "flags": {
   "splash": true,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "streltsy",
  "name": "Streltsy",
  "unique": false,
  "civs": [
   "by",
   "ru"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/streltsy-4.png",
  "description": "Most powerful ranged infantry with reasonable melee capabilities. Increased attack speed while stationary.\n+ High damage\n+ Lower cost than Handcannoneer\n- Slow movement speed\n\nMercenary that can be purchased per 3 units for a total of 720 Olive Oil.\n\nRequires the Western Mercenary Contract.",
  "traits": {
   "en": [
    "+ High damage",
    "+ Lower cost than Handcannoneer",
    "- Slow movement speed"
   ],
   "de": [
    "+ Hoher Schaden",
    "+ Kostengünstiger als Handrohrschütze",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Medium Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 130,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 240,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 90
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 38,
    "speed": 2.125,
    "range": 4,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 130,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 240,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 90
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 38,
      "speed": 2.125,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "sultans-elite-tower-elephant",
  "name": "Sultan's Elite Tower Elephant",
  "unique": true,
  "civs": [
   "de"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/sultans-elite-tower-elephant-3.png",
  "description": "Powerful ranged cavalry that can fire while moving.\n+ High health\n+ Mounted with Handcannoneers\n+ Capable of attacking Stone Walls\n- Slow movement speed",
  "traits": {
   "en": [
    "+ High health",
    "+ Mounted with Handcannoneers",
    "+ Capable of attacking Stone Walls",
    "- Slow movement speed"
   ],
   "de": [
    "+ Hohe TP",
    "+ Von starken Bogenschützen geritten",
    "+ Kann Steinwälle angreifen",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Ranged Cavalry",
   "Elephant"
  ],
  "classes": [
   "cavalry",
   "cavalry_archer",
   "elephant",
   "gunpowder",
   "melee",
   "military",
   "ranged",
   "war_elephant"
  ],
  "category": "kavallerie",
  "hp": 600,
  "armor": {
   "melee": 0,
   "ranged": 7
  },
  "movement": 0.875,
  "costs": {
   "food": 400,
   "wood": 0,
   "gold": 600,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 1000,
   "popcap": 3,
   "time": 200
  },
  "weapons": [
   {
    "name": "Tusks",
    "type": "melee",
    "damage": 30,
    "speed": 2.875,
    "range": 1,
    "burst": false,
    "modifiers": [
     {
      "value": 40,
      "property": "meleeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   },
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 38,
    "speed": 1.625,
    "range": 5,
    "burst": false,
    "modifiers": [],
    "burstCount": 2
   }
  ],
  "ages": {
   "3": {
    "hp": 600,
    "armor": {
     "melee": 0,
     "ranged": 7
    },
    "movement": 0.875,
    "costs": {
     "food": 400,
     "wood": 0,
     "gold": 600,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 1000,
     "popcap": 3,
     "time": 200
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 30,
      "speed": 2.875,
      "range": 1,
      "burst": false,
      "modifiers": [
       {
        "value": 40,
        "property": "meleeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     },
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 38,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [],
      "burstCount": 2
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "szlachta-cavalry",
  "name": "Szlachta Cavalry",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/szlachta-cavalry-4.png",
  "description": "Expensive cavalry with high damage and ranged armor. Slows enemy's attack speed when attacking.\n+ Heavy armor\n+ Strong versus Light Infantry\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong versus Light Infantry",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark gegen leichte Infanterie",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 330,
  "armor": {
   "melee": 2,
   "ranged": 8
  },
  "movement": 1.725,
  "costs": {
   "food": 180,
   "wood": 0,
   "gold": 120,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 300,
   "popcap": 1,
   "time": 40
  },
  "weapons": [
   {
    "name": "War Hammer",
    "type": "melee",
    "damage": 30,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 8,
      "property": "meleeAttack",
      "groups": [
       [
        "infantry",
        "light"
       ]
      ]
     }
    ]
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 45,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": [
     {
      "value": 8,
      "property": "meleeAttack",
      "groups": [
       [
        "infantry",
        "light"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 330,
    "armor": {
     "melee": 2,
     "ranged": 8
    },
    "movement": 1.725,
    "costs": {
     "food": 180,
     "wood": 0,
     "gold": 120,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 300,
     "popcap": 1,
     "time": 40
    },
    "weapons": [
     {
      "name": "War Hammer",
      "type": "melee",
      "damage": 30,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "meleeAttack",
        "groups": [
         [
          "infantry",
          "light"
         ]
        ]
       }
      ]
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 45,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": [
       {
        "value": 8,
        "property": "meleeAttack",
        "groups": [
         [
          "infantry",
          "light"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "tacksman",
  "name": "Tacksman",
  "unique": true,
  "civs": [
   "sco"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/tacksman-4.png",
  "description": "Powerful all-purpose ranged infantry that enhances nearby Highland Warrior damage.\n+ High damage\n- High cost\n- Slow movement speed\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High damage",
    "- High cost",
    "- Slow movement speed",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hoher Schaden",
    "- Hohe Kosten",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Medium Gunpowder Infantry",
   "Highland Warrior"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 130,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 160,
   "wood": 0,
   "gold": 90,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 250,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Heron Butt Musket",
    "type": "ranged",
    "damage": 38,
    "speed": 2.125,
    "range": 4,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 130,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 160,
     "wood": 0,
     "gold": 90,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 250,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Heron Butt Musket",
      "type": "ranged",
      "damage": 38,
      "speed": 2.125,
      "range": 4,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "tanegashima-ashigaru",
  "name": "Tanegashima Ashigaru",
  "unique": true,
  "civs": [
   "sen"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/tanegashima-ashigaru-3.png",
  "description": "Powerful ranged infantry that is effective against armored units.\n+ High damage\n- High cost\n- Slow movement speed\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High damage",
    "- High cost",
    "- Slow movement speed",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hoher Schaden",
    "- Hohe Kosten",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter durch Reiter"
   ]
  },
  "displayClasses": [
   "Medium Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 95,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 70,
   "wood": 0,
   "gold": 70,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 140,
   "popcap": 1,
   "time": 24
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 15,
    "speed": 2.5,
    "range": 4.5,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 70,
     "wood": 0,
     "gold": 70,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 15,
      "speed": 2.5,
      "range": 4.5,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 115,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 70,
     "wood": 0,
     "gold": 70,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 140,
     "popcap": 1,
     "time": 24
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 19,
      "speed": 2.5,
      "range": 4.5,
      "burst": false,
      "modifiers": [
       {
        "value": 14,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "tanegashima-ashigaru-levy",
  "name": "Tanegashima Ashigaru Levy",
  "unique": true,
  "civs": [
   "sen"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/tanegashima-ashigaru-levy-3.png",
  "description": "Powerful ranged infantry that is effective against armored units.\n+ High damage\n- High cost\n- Slow movement speed\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ High damage",
    "- High cost",
    "- Slow movement speed",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hoher Schaden",
    "- Hohe Kosten",
    "- Langsame Bewegungsgeschwindigkeit",
    "- Konter durch Reiter"
   ]
  },
  "displayClasses": [
   "Medium Gunpowder Infantry"
  ],
  "classes": [
   "gunpowder",
   "handcannon",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 90,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Handcannon",
    "type": "ranged",
    "damage": 15,
    "speed": 2.5,
    "range": 4.5,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "rangedAttack",
      "groups": [
       [
        "heavy"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 90,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Handcannon",
      "type": "ranged",
      "damage": 15,
      "speed": 2.5,
      "range": 4.5,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "rangedAttack",
        "groups": [
         [
          "heavy"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "templar-brother",
  "name": "Templar Brother",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/templar-brother-3.png",
  "description": "Expensive cavalry with high damage and melee armor. Effective against melee units.\n+ Heavy armor\n+ Strong in melee combat\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Strong in melee combat",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Stark im Nahkampf",
    "- Wird von Speerkämpfern und Armbrustschützen gekontert."
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 275,
  "armor": {
   "melee": 4,
   "ranged": 4
  },
  "movement": 1.625,
  "costs": {
   "food": 120,
   "wood": 0,
   "gold": 140,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 260,
   "popcap": 1,
   "time": 38
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 24,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 36,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 275,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 140,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 260,
     "popcap": 1,
     "time": 38
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 24,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 36,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 330,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 120,
     "wood": 0,
     "gold": 140,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 260,
     "popcap": 1,
     "time": 38
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 29,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 43,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "teutonic-knight",
  "name": "Teutonic Knight",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/teutonic-knight-4.png",
  "description": "Extremely powerful and Expensive Heavy Infantry. Lowers the armor of nearby enemy units. Becomes more powerful after defeating an enemy.\n+ Excellent in melee combat\n- Weak to Crossbowmen\n- Low Mobility",
  "traits": {
   "en": [
    "+ Excellent in melee combat",
    "- Weak to Crossbowmen",
    "- Low Mobility"
   ],
   "de": [
    "+ Hervorragend im Nahkampf",
    "- Schwach gegen Armbrustschützen",
    "- Geringe Mobilität"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 310,
  "armor": {
   "melee": 6,
   "ranged": 6
  },
  "movement": 0.975,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 180,
   "popcap": 1,
   "time": 28
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 24,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "4": {
    "hp": 310,
    "armor": {
     "melee": 6,
     "ranged": 6
    },
    "movement": 0.975,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 180,
     "popcap": 1,
     "time": 28
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 24,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "torguud",
  "name": "Torguud",
  "unique": true,
  "civs": [
   "gol"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/torguud-2.png",
  "description": "Expensive cavalry with high health and melee armor. Effective against melee units. Protects the Khan when nearby by redirecting damage to themselves and can heal the Khan while out of combat. \n+ Heavy armor\n+ High Health\n+ Automatically improves with each Age\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ High Health",
    "+ Automatically improves with each Age",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Hohe Gesundheit",
    "+ Verbessert sich automatisch mit jedem Zeitalter",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 200,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 75,
   "wood": 0,
   "gold": 0,
   "stone": 100,
   "oliveoil": 0,
   "silver": 0,
   "total": 175,
   "popcap": 1,
   "time": 60
  },
  "weapons": [
   {
    "name": "Mace",
    "type": "melee",
    "damage": 10,
    "speed": 1.375,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Lance",
    "type": "melee",
    "damage": 15,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 200,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 0,
     "stone": 100,
     "oliveoil": 0,
     "silver": 0,
     "total": 175,
     "popcap": 1,
     "time": 60
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 10,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 15,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 240,
    "armor": {
     "melee": 4,
     "ranged": 4
    },
    "movement": 1.625,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 0,
     "stone": 100,
     "oliveoil": 0,
     "silver": 0,
     "total": 175,
     "popcap": 1,
     "time": 45
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 12,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 19,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 280,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.625,
    "costs": {
     "food": 75,
     "wood": 0,
     "gold": 0,
     "stone": 100,
     "oliveoil": 0,
     "silver": 0,
     "total": 175,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Mace",
      "type": "melee",
      "damage": 17,
      "speed": 1.375,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Lance",
      "type": "melee",
      "damage": 26,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "tower-elephant",
  "name": "Tower Elephant",
  "unique": false,
  "civs": [
   "by",
   "de"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/tower-elephant-4.png",
  "description": "Powerful ranged cavalry that can fire while moving.\n+ High health\n+ Mounted with powerful Archers\n+ Capable of attacking Stone Walls\n- Slow movement speed\n\nMercenary that can be purchased for 1000 Olive Oil.\n\nRequires the Eastern Mercenary Contract.",
  "traits": {
   "en": [
    "+ High health",
    "+ Mounted with powerful Archers",
    "+ Capable of attacking Stone Walls",
    "- Slow movement speed"
   ],
   "de": [
    "+ Hohe TP",
    "+ Von starken Bogenschützen geritten",
    "+ Kann Steinmauern angreifen",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Ranged Cavalry",
   "Elephant"
  ],
  "classes": [
   "cavalry",
   "elephant",
   "melee",
   "military",
   "ranged",
   "war_elephant",
   "cavalry_archer"
  ],
  "category": "kavallerie",
  "hp": 600,
  "armor": {
   "melee": 0,
   "ranged": 7
  },
  "movement": 0.875,
  "costs": {
   "food": 400,
   "wood": 0,
   "gold": 600,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 1000,
   "popcap": 3,
   "time": 60
  },
  "weapons": [
   {
    "name": "Tusks",
    "type": "melee",
    "damage": 30,
    "speed": 2.875,
    "range": 1,
    "burst": false,
    "modifiers": [
     {
      "value": 40,
      "property": "meleeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   },
   {
    "name": "Bow",
    "type": "ranged",
    "damage": 15,
    "speed": 1.375,
    "range": 5,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 600,
    "armor": {
     "melee": 0,
     "ranged": 7
    },
    "movement": 0.875,
    "costs": {
     "food": 400,
     "wood": 0,
     "gold": 600,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 1000,
     "popcap": 3,
     "time": 60
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 30,
      "speed": 2.875,
      "range": 1,
      "burst": false,
      "modifiers": [
       {
        "value": 40,
        "property": "meleeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     },
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 15,
      "speed": 1.375,
      "range": 5,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 600,
    "armor": {
     "melee": 0,
     "ranged": 7
    },
    "movement": 0.875,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 1000,
     "silver": 0,
     "total": 1000,
     "popcap": 3,
     "time": 130
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 30,
      "speed": 2.875,
      "range": 1,
      "burst": false,
      "modifiers": [
       {
        "value": 40,
        "property": "meleeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     },
     {
      "name": "Bow",
      "type": "ranged",
      "damage": 15,
      "speed": 1.375,
      "range": 5,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "tower-of-the-sultan",
  "name": "Tower of the Sultan",
  "unique": true,
  "civs": [
   "ay"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/tower-of-the-sultan-3.png",
  "description": "Massive infantry transport effective against buildings and walls. Move speed increases for each unit garrisoned inside.\n+ Fires arrows\n+ High ranged armor\n+ High health\n- Slow move speed when empty",
  "traits": {
   "en": [
    "+ Fires arrows",
    "+ High ranged armor",
    "+ High health",
    "- Slow move speed when empty"
   ],
   "de": [
    "+ Feuert Pfeile",
    "+ Hohe Fernkampfpanzerung",
    "+ Hohe Gesundheit",
    "- Langsam, wenn niemand einquartiert ist"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 800,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 95
  },
  "movement": 0.5,
  "costs": {
   "food": 0,
   "wood": 650,
   "gold": 350,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 1000,
   "popcap": 3,
   "time": 140
  },
  "weapons": [],
  "ages": {
   "3": {
    "hp": 800,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.5,
    "costs": {
     "food": 0,
     "wood": 650,
     "gold": 350,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 1000,
     "popcap": 3,
     "time": 140
    },
    "weapons": [],
    "resistance": {
     "melee": 0,
     "ranged": 95
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "traction-trebuchet",
  "name": "Traction Trebuchet",
  "unique": true,
  "civs": [
   "gol",
   "jin",
   "mo"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/traction-trebuchet-3.png",
  "description": "Powerful siege engine effective at destroying buildings and walls over a long distance.\n+ Bonus damage vs buildings\n+ High mobility\n- Must be set up to fire\n- Inaccurate against units",
  "traits": {
   "en": [
    "+ Bonus damage vs buildings",
    "+ High mobility",
    "- Must be set up to fire",
    "- Inaccurate against units"
   ],
   "de": [
    "+ Bonusschaden gegen Gebäude",
    "+ Sehr beweglich",
    "- Muss vor dem Einsatz aufgebaut werden",
    "- Ungenau gegen Einheiten"
   ]
  },
  "displayClasses": [
   "Siege"
  ],
  "classes": [
   "military",
   "siege"
  ],
  "category": "belagerung",
  "hp": 125,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "resistance": {
   "melee": 0,
   "ranged": 80
  },
  "movement": 0.875,
  "costs": {
   "food": 0,
   "wood": 300,
   "gold": 100,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 400,
   "popcap": 2,
   "time": 30
  },
  "weapons": [
   {
    "name": "Trebuchet",
    "type": "siege",
    "damage": 40,
    "speed": 8.625,
    "range": 14,
    "burst": false,
    "modifiers": [
     {
      "value": 190,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 190,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 125,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 0.875,
    "costs": {
     "food": 0,
     "wood": 300,
     "gold": 100,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 400,
     "popcap": 2,
     "time": 30
    },
    "weapons": [
     {
      "name": "Trebuchet",
      "type": "siege",
      "damage": 40,
      "speed": 8.625,
      "range": 14,
      "burst": false,
      "modifiers": [
       {
        "value": 190,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 190,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ]
     }
    ],
    "resistance": {
     "melee": 0,
     "ranged": 80
    }
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "uma-bannerman",
  "name": "Uma Bannerman",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/uma-bannerman-2.png",
  "description": "Mounted Samurai with an aura that increases damage of cavalry. Comes with the Deflective Armor ability that periodically blocks attacks.\n+ Banner drops on death\n+ Fast move speed\n+ Heavy armor\n- Countered by Spearmen and Crossbowmen",
  "traits": {
   "en": [
    "+ Banner drops on death",
    "+ Fast move speed",
    "+ Heavy armor",
    "- Countered by Spearmen and Crossbowmen"
   ],
   "de": [
    "+ Banner fällt bei Tod",
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Schwere Rüstung",
    "- Konter: Speerkämpfer und Armbrustschützen"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry"
  ],
  "classes": [
   "armored",
   "cavalry",
   "cavalry_armored",
   "heavy",
   "horse",
   "knight",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "support",
  "hp": 230,
  "armor": {
   "melee": 3,
   "ranged": 3
  },
  "movement": 1.625,
  "costs": {
   "food": 140,
   "wood": 0,
   "gold": 110,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 250,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Katana",
    "type": "melee",
    "damage": 16,
    "speed": 1.5,
    "range": 0.2875,
    "burst": false,
    "modifiers": []
   },
   {
    "name": "Naginata",
    "type": "melee",
    "damage": 24,
    "speed": 0.525,
    "range": 1.0375,
    "burst": true,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 230,
    "armor": {
     "melee": 3,
     "ranged": 3
    },
    "movement": 1.625,
    "costs": {
     "food": 140,
     "wood": 0,
     "gold": 110,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 250,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Katana",
      "type": "melee",
      "damage": 16,
      "speed": 1.5,
      "range": 0.2875,
      "burst": false,
      "modifiers": []
     },
     {
      "name": "Naginata",
      "type": "melee",
      "damage": 24,
      "speed": 0.525,
      "range": 1.0375,
      "burst": true,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "varangian-guard",
  "name": "Varangian Guard",
  "unique": true,
  "civs": [
   "by",
   "mac"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/varangian-guard-3.png",
  "description": "Tough infantry with good damage. Can use Berserking to increase damage for reduced armor.\n+ Heavy armor\n+ Increases armor of Transports\n+ Disembarking from Transport Ships grants move speed\n+ Increased armor near allied Wonders\n- Slow move speed\n- Countered by Crossbowmen",
  "traits": {
   "en": [
    "+ Heavy armor",
    "+ Increases armor of Transports",
    "+ Disembarking from Transport Ships grants move speed",
    "+ Increased armor near allied Wonders"
   ],
   "de": [
    "+ Schwere Rüstung",
    "+ Erhöht die Rüstung von Transportmitteln",
    "+ Größere Bewegungsgeschwindigkeit nach Landung mit Transportschiffen",
    "+ Erhöhte Rüstung in der Nähe von Weltwundern Verbündeter"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry",
   "Heavy Melee Varangian Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 115,
  "armor": {
   "melee": 4,
   "ranged": 2
  },
  "movement": 1.125,
  "costs": {
   "food": 80,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 25
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 11,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "2": {
    "hp": 115,
    "armor": {
     "melee": 4,
     "ranged": 2
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 25
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 11,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "3": {
    "hp": 140,
    "armor": {
     "melee": 5,
     "ranged": 4
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 13,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   },
   "4": {
    "hp": 195,
    "armor": {
     "melee": 6,
     "ranged": 6
    },
    "movement": 1.125,
    "costs": {
     "food": 80,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 16,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": true,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "venetian-galley",
  "name": "Venetian Galley",
  "unique": true,
  "civs": [
   "kt"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/venetian-galley-4.png",
  "description": "Large oared vessel with a long range forward mounted Trebuchet.\n+ Long Range\n+ Anti-structure specialist",
  "traits": {
   "en": [
    "+ Long Range",
    "+ Anti-structure specialist"
   ],
   "de": [
    "+ Hohe Reichweite",
    "+ Effektiv gegen Gebäude"
   ]
  },
  "displayClasses": [
   "Trebuchet Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 700,
  "armor": {
   "melee": 0,
   "ranged": 1
  },
  "movement": 1,
  "costs": {
   "food": 0,
   "wood": 360,
   "gold": 300,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 660,
   "popcap": 5,
   "time": 50
  },
  "weapons": [
   {
    "name": "Trebuchet",
    "type": "siege",
    "damage": 25,
    "speed": 11.375,
    "range": 16,
    "burst": false,
    "modifiers": [
     {
      "value": 200,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     },
     {
      "value": 100,
      "property": "siegeAttack",
      "groups": [
       [
        "naval",
        "unit"
       ]
      ]
     }
    ],
    "burstCount": 2
   }
  ],
  "ages": {
   "4": {
    "hp": 700,
    "armor": {
     "melee": 0,
     "ranged": 1
    },
    "movement": 1,
    "costs": {
     "food": 0,
     "wood": 360,
     "gold": 300,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 660,
     "popcap": 5,
     "time": 50
    },
    "weapons": [
     {
      "name": "Trebuchet",
      "type": "siege",
      "damage": 25,
      "speed": 11.375,
      "range": 16,
      "burst": false,
      "modifiers": [
       {
        "value": 200,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       },
       {
        "value": 100,
        "property": "siegeAttack",
        "groups": [
         [
          "naval",
          "unit"
         ]
        ]
       }
      ],
      "burstCount": 2
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "war-canoe",
  "name": "War Canoe",
  "unique": false,
  "civs": [
   "ma"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/war-canoe-2.png",
  "description": "Ship equipped with broadside ballistae.\n+ Strong against Arrow Ships\n- Lower maneuverability",
  "traits": {
   "en": [
    "+ Strong against Arrow Ships",
    "- Lower maneuverability"
   ],
   "de": [
    "+ Stark gegen Bogenschützenschiffe",
    "- Schlechte Manövrierfähigkeit"
   ]
  },
  "displayClasses": [
   "Springald Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 450,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.375,
  "costs": {
   "food": 110,
   "wood": 200,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 340,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Ballista",
    "type": "ranged",
    "damage": 35,
    "speed": 4.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 45,
      "property": "rangedAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 55,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 450,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.375,
    "costs": {
     "food": 110,
     "wood": 200,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 35,
      "speed": 4.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 45,
        "property": "rangedAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 55,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "war-cog",
  "name": "War Cog",
  "unique": true,
  "civs": [
   "fr"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/war-cog-2.png",
  "description": "Ship equipped with broadside ballistae.\n+ Strong against Arrow Ships\n- Lower maneuverability",
  "traits": {
   "en": [
    "+ Strong against Arrow Ships",
    "- Lower maneuverability"
   ],
   "de": [
    "+ Stark gegen Bogenschützenschiffe",
    "- Schlechte Manövrierfähigkeit"
   ]
  },
  "displayClasses": [
   "Springald Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 450,
  "armor": {
   "melee": 0,
   "ranged": 4
  },
  "movement": 1.375,
  "costs": {
   "food": 75,
   "wood": 200,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 305,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Ballista",
    "type": "ranged",
    "damage": 35,
    "speed": 4.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 45,
      "property": "rangedAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 55,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 450,
    "armor": {
     "melee": 0,
     "ranged": 4
    },
    "movement": 1.375,
    "costs": {
     "food": 75,
     "wood": 200,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 305,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 35,
      "speed": 4.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 45,
        "property": "rangedAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 55,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "war-elephant",
  "name": "War Elephant",
  "unique": false,
  "civs": [
   "by",
   "de",
   "tug"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/war-elephant-3.png",
  "description": "Heavy cavalry effective against cavalry, siege engines, walls, and buildings.\n+ High health and armor\n+ Mounted with an advanced Spearman\n+ Capable of attacking Stone Walls\n- Slow movement speed\n\nMercenary that can be purchased for 680 Olive Oil.\n\nThis Mercenary can only be purchased on Mercenary Houses built near a neutral Trade Post that list this unit. The chance of this unit being available on a Trade Post is 20%.",
  "traits": {
   "en": [
    "+ High health and armor",
    "+ Mounted with an advanced Spearman",
    "+ Capable of attacking Stone Walls",
    "- Slow movement speed"
   ],
   "de": [
    "+ Hohe TP und Rüstung",
    "+ Von Speerkämpfern geritten",
    "+ Kann Steinmauern angreifen",
    "- Niedrige Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Heavy Melee Cavalry",
   "Elephant"
  ],
  "classes": [
   "armored",
   "cavalry",
   "elephant",
   "heavy",
   "melee",
   "military",
   "war_elephant"
  ],
  "category": "kavallerie",
  "hp": 800,
  "armor": {
   "melee": 4,
   "ranged": 5
  },
  "movement": 1,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 680,
   "silver": 0,
   "total": 680,
   "popcap": 3,
   "time": 100
  },
  "weapons": [
   {
    "name": "Tusks",
    "type": "melee",
    "damage": 50,
    "speed": 2.875,
    "range": 1,
    "burst": false,
    "modifiers": [
     {
      "value": 45,
      "property": "meleeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   },
   {
    "name": "Charge",
    "type": "melee",
    "damage": 80,
    "speed": 1.375,
    "range": 1,
    "burst": true,
    "modifiers": []
   },
   {
    "name": "Spear",
    "type": "melee",
    "damage": 25,
    "speed": 1.875,
    "range": 1.25,
    "burst": false,
    "modifiers": [
     {
      "value": 40,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     },
     {
      "value": 6,
      "property": "meleeAttack",
      "groups": [
       [
        "war",
        "elephant"
       ]
      ]
     },
     {
      "value": 34,
      "property": "meleeAttack",
      "groups": [
       [
        "worker",
        "elephant"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 800,
    "armor": {
     "melee": 4,
     "ranged": 5
    },
    "movement": 1,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 680,
     "silver": 0,
     "total": 680,
     "popcap": 3,
     "time": 100
    },
    "weapons": [
     {
      "name": "Tusks",
      "type": "melee",
      "damage": 50,
      "speed": 2.875,
      "range": 1,
      "burst": false,
      "modifiers": [
       {
        "value": 45,
        "property": "meleeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     },
     {
      "name": "Charge",
      "type": "melee",
      "damage": 80,
      "speed": 1.375,
      "range": 1,
      "burst": true,
      "modifiers": []
     },
     {
      "name": "Spear",
      "type": "melee",
      "damage": 25,
      "speed": 1.875,
      "range": 1.25,
      "burst": false,
      "modifiers": [
       {
        "value": 40,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "meleeAttack",
        "groups": [
         [
          "war",
          "elephant"
         ]
        ]
       },
       {
        "value": 34,
        "property": "meleeAttack",
        "groups": [
         [
          "worker",
          "elephant"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "war-junk",
  "name": "War Junk",
  "unique": false,
  "civs": [
   "ch",
   "gol",
   "ja",
   "jin",
   "mo",
   "sen",
   "zx"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/war-junk-2.png",
  "description": "Ship equipped with broadside ballistae.\n+ Strong against Arrow Ships\n- Lower maneuverability",
  "traits": {
   "en": [
    "+ Strong against Arrow Ships",
    "- Lower maneuverability"
   ],
   "de": [
    "+ Stark gegen Bogenschützenschiffe",
    "- Schlechte Manövrierfähigkeit"
   ]
  },
  "displayClasses": [
   "Springald Ship"
  ],
  "classes": [
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 450,
  "armor": {
   "melee": 0,
   "ranged": 3
  },
  "movement": 1.375,
  "costs": {
   "food": 110,
   "wood": 200,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 340,
   "popcap": 3,
   "time": 30
  },
  "weapons": [
   {
    "name": "Ballista",
    "type": "ranged",
    "damage": 35,
    "speed": 4.125,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 45,
      "property": "rangedAttack",
      "groups": [
       [
        "archer",
        "ship"
       ]
      ]
     },
     {
      "value": 55,
      "property": "rangedAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "3": {
    "hp": 450,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.375,
    "costs": {
     "food": 110,
     "wood": 200,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 340,
     "popcap": 3,
     "time": 30
    },
    "weapons": [
     {
      "name": "Ballista",
      "type": "ranged",
      "damage": 35,
      "speed": 4.125,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 45,
        "property": "rangedAttack",
        "groups": [
         [
          "archer",
          "ship"
         ]
        ]
       },
       {
        "value": 55,
        "property": "rangedAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "warrior-monk",
  "name": "Warrior Monk",
  "unique": true,
  "civs": [
   "ru"
  ],
  "minAge": 3,
  "icon": "https://data.aoe4world.com/images/units/warrior-monk-3.png",
  "description": "Military-minded support unit that improves combat capabilities of nearby units after it attacks. Can pick up Relics, convert enemy units, and capture Sacred Sites.\n+ Heals friendly units\n+ High utility in large armies\n- Low damage",
  "traits": {
   "en": [
    "+ Heals friendly units",
    "+ High utility in large armies",
    "- Low damage"
   ],
   "de": [
    "+ Heilt verbündete Einheiten",
    "+ Hohe Vielseitigkeit in großen Armeen",
    "- Geringer Schaden"
   ]
  },
  "displayClasses": [
   "Religious Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "military",
   "monk"
  ],
  "category": "support",
  "hp": 190,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.625,
  "costs": {
   "food": 40,
   "wood": 0,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 240,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 11,
    "speed": 1.75,
    "range": 0.75,
    "burst": false,
    "modifiers": []
   }
  ],
  "ages": {
   "3": {
    "hp": 190,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.625,
    "costs": {
     "food": 40,
     "wood": 0,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 240,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.75,
      "range": 0.75,
      "burst": false,
      "modifiers": []
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "warrior-scout",
  "name": "Warrior Scout",
  "unique": true,
  "civs": [
   "ma"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/warrior-scout-2.png",
  "description": "Fast cavalry effective at raiding, exploring the world, hunting wildlife, and herding Sheep.\n+ Increased health regeneration\n+ Increased move speed\n+ Able to see into Stealth Forests\n- Weak in combat",
  "traits": {
   "en": [
    "+ Increased health regeneration",
    "+ Increased move speed",
    "+ Able to see into Stealth Forests",
    "- Weak in combat"
   ],
   "de": [
    "+ Erhöhte Gesundheitsregeneration",
    "+ Erhöhte Bewegungsgeschwindigkeit",
    "+ Kann Waldtarnung sehen",
    "- Schwach im Kampf"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "horse",
   "melee",
   "military",
   "military_cavalry",
   "scout"
  ],
  "category": "kavallerie",
  "hp": 110,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.75,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 90,
   "popcap": 1,
   "time": 14
  },
  "weapons": [
   {
    "name": "Tamba",
    "type": "melee",
    "damage": 7,
    "speed": 2,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "scout"
       ]
      ]
     },
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 110,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.75,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 14
    },
    "weapons": [
     {
      "name": "Tamba",
      "type": "melee",
      "damage": 7,
      "speed": 2,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "scout"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 130,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.875,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 14
    },
    "weapons": [
     {
      "name": "Tamba",
      "type": "melee",
      "damage": 9,
      "speed": 2,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "scout"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       },
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 155,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.875,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 14
    },
    "weapons": [
     {
      "name": "Tamba",
      "type": "melee",
      "damage": 11,
      "speed": 2,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "scout"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       },
       {
        "value": 11,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "warship",
  "name": "Warship",
  "unique": false,
  "civs": [
   "mac",
   "vik"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/warship-4.png",
  "description": "Large sailed war vessel armed with broadside cannons.\n+ Anti-structure specialist\n- Low movement speed",
  "traits": {
   "en": [
    "+ Anti-structure specialist",
    "- Low movement speed"
   ],
   "de": [
    "+ Effektiv gegen Gebäude",
    "- Geringe Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Warship"
  ],
  "classes": [
   "gunpowder",
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 700,
  "armor": {
   "melee": 0,
   "ranged": 5
  },
  "movement": 1.25,
  "costs": {
   "food": 200,
   "wood": 200,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 5,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 45,
    "speed": 5.625,
    "range": 9,
    "burst": false,
    "modifiers": [
     {
      "value": 70,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 700,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 200,
     "wood": 200,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 5,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 45,
      "speed": 5.625,
      "range": 9,
      "burst": false,
      "modifiers": [
       {
        "value": 70,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "wynguard-footman",
  "name": "Wynguard Footman",
  "unique": true,
  "civs": [
   "en"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/wynguard-footman-4.png",
  "description": "Specialized man at arms with high health and pierce armor.\n- Slow movement\n- Countered by Crossbowmen",
  "traits": {
   "en": [
    "- Slow movement",
    "- Countered by Crossbowmen"
   ],
   "de": [
    "- Langsame Bewegung",
    "- Wird von Armbrustschützen gekontert"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 280,
  "armor": {
   "melee": 3,
   "ranged": 6
  },
  "movement": 1.125,
  "costs": {
   "food": 60,
   "wood": 0,
   "gold": 40,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 100,
   "popcap": 1,
   "time": 35
  },
  "weapons": [
   {
    "name": "Ax",
    "type": "melee",
    "damage": 20,
    "speed": 1.625,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 5,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 280,
    "armor": {
     "melee": 3,
     "ranged": 6
    },
    "movement": 1.125,
    "costs": {
     "food": 60,
     "wood": 0,
     "gold": 40,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 100,
     "popcap": 1,
     "time": 35
    },
    "weapons": [
     {
      "name": "Ax",
      "type": "melee",
      "damage": 20,
      "speed": 1.625,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "wynguard-ranger",
  "name": "Wynguard Ranger",
  "unique": true,
  "civs": [
   "en"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/wynguard-ranger-4.png",
  "description": "Master longbowmen with increased range and damage, good vs. unarmored targets.\n+ Long range\n+ Can construct Palings to fend off cavalry charges\n- Slow movement speed\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Long range",
    "+ Can construct Palings to fend off cavalry charges",
    "- Slow movement speed",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hohe Reichweite",
    "+ Kann Pfähle gegen Kavallerie-Sturmangriffe errichten",
    "- Niedrige Bewegungsgeschwindigkeit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "archer",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 125,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 40,
   "wood": 50,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 90,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Longbow",
    "type": "ranged",
    "damage": 12,
    "speed": 1.625,
    "range": 8,
    "burst": false,
    "modifiers": [
     {
      "value": 12,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 12,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 125,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 40,
     "wood": 50,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 90,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Longbow",
      "type": "ranged",
      "damage": 12,
      "speed": 1.625,
      "range": 8,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 12,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "xebec",
  "name": "Xebec",
  "unique": false,
  "civs": [
   "ab",
   "ay",
   "de",
   "tug"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/xebec-4.png",
  "description": "Large sailed war vessel armed with broadside cannons.\n+ Anti-structure specialist\n- Low movement speed",
  "traits": {
   "en": [
    "+ Anti-structure specialist",
    "- Low movement speed"
   ],
   "de": [
    "+ Effektiv gegen Gebäude",
    "- Geringe Bewegungsgeschwindigkeit"
   ]
  },
  "displayClasses": [
   "Warship"
  ],
  "classes": [
   "gunpowder",
   "massive",
   "military",
   "naval_military",
   "naval_unit",
   "ranged",
   "ship"
  ],
  "category": "marine",
  "hp": 700,
  "armor": {
   "melee": 0,
   "ranged": 5
  },
  "movement": 1.25,
  "costs": {
   "food": 200,
   "wood": 200,
   "gold": 200,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 600,
   "popcap": 5,
   "time": 45
  },
  "weapons": [
   {
    "name": "Cannon",
    "type": "siege",
    "damage": 45,
    "speed": 5.625,
    "range": 9,
    "burst": false,
    "modifiers": [
     {
      "value": 70,
      "property": "siegeAttack",
      "groups": [
       [
        "building"
       ]
      ]
     }
    ],
    "burstCount": 3
   }
  ],
  "ages": {
   "4": {
    "hp": 700,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 200,
     "wood": 200,
     "gold": 200,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 600,
     "popcap": 5,
     "time": 45
    },
    "weapons": [
     {
      "name": "Cannon",
      "type": "siege",
      "damage": 45,
      "speed": 5.625,
      "range": 9,
      "burst": false,
      "modifiers": [
       {
        "value": 70,
        "property": "siegeAttack",
        "groups": [
         [
          "building"
         ]
        ]
       }
      ],
      "burstCount": 3
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "yari-cavalry",
  "name": "Yari Cavalry",
  "unique": true,
  "civs": [
   "sen"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/yari-cavalry-2.png",
  "description": "Fast cavalry effective at raiding, flanking, and countering ranged units. Bonus damage against cavalry.\n+ High movement speed\n- Weak against melee units\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ High movement speed",
    "- Weak against melee units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Schwach gegen Nahkampfeinheiten",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 135,
  "armor": {
   "melee": 0,
   "ranged": 2
  },
  "movement": 1.875,
  "costs": {
   "food": 115,
   "wood": 30,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 145,
   "popcap": 1,
   "time": 22.5
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 9,
    "speed": 1.75,
    "range": 0.375,
    "burst": false,
    "modifiers": [
     {
      "value": 9,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 9,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     },
     {
      "value": 2,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 135,
    "armor": {
     "melee": 0,
     "ranged": 2
    },
    "movement": 1.875,
    "costs": {
     "food": 115,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 145,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       },
       {
        "value": 2,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 175,
    "armor": {
     "melee": 0,
     "ranged": 3
    },
    "movement": 1.875,
    "costs": {
     "food": 115,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 145,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 11,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 11,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 11,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       },
       {
        "value": 3,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 200,
    "armor": {
     "melee": 0,
     "ranged": 5
    },
    "movement": 1.875,
    "costs": {
     "food": 115,
     "wood": 30,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 145,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 13,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 13,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       },
       {
        "value": 4,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "yari-cavalry-levy",
  "name": "Yari Cavalry Levy",
  "unique": false,
  "civs": [
   "sen"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/yari-cavalry-levy-1.png",
  "description": "Fast cavalry effective at raiding, flanking, and countering ranged units. Bonus damage against cavalry.\n+ High movement speed\n- Weak against melee units\n- Countered by Spearmen",
  "traits": {
   "en": [
    "+ High movement speed",
    "- Weak against melee units",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Schwach gegen Nahkampfeinheiten",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military",
   "military_cavalry"
  ],
  "category": "kavallerie",
  "hp": 135,
  "armor": {
   "melee": 0,
   "ranged": 2
  },
  "movement": 1.875,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Spear",
    "type": "melee",
    "damage": 9,
    "speed": 1.75,
    "range": 0.375,
    "burst": false,
    "modifiers": [
     {
      "value": 9,
      "property": "meleeAttack",
      "groups": [
       [
        "ranged"
       ]
      ]
     },
     {
      "value": 9,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     },
     {
      "value": 2,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 135,
    "armor": {
     "melee": 0,
     "ranged": 2
    },
    "movement": 1.875,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Spear",
      "type": "melee",
      "damage": 9,
      "speed": 1.75,
      "range": 0.375,
      "burst": false,
      "modifiers": [
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "ranged"
         ]
        ]
       },
       {
        "value": 9,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       },
       {
        "value": 2,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "yeoman",
  "name": "Yeoman",
  "unique": true,
  "civs": [
   "hl"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/yeoman-2.png",
  "description": "Quick and long-ranged infantry with good damage vs. unarmored targets.\n+ Long Range\n+ Fast movement speed\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Long Range",
    "+ Fast movement speed",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Große Reichweite",
    "+ Schnelle Bewegungsgeschwindigkeit",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "archer",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 70,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.3125,
  "costs": {
   "food": 50,
   "wood": 45,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 95,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Longbow",
    "type": "ranged",
    "damage": 5,
    "speed": 1.625,
    "range": 6,
    "burst": false,
    "modifiers": [
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.3125,
    "costs": {
     "food": 50,
     "wood": 45,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 95,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Longbow",
      "type": "ranged",
      "damage": 5,
      "speed": 1.625,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.3125,
    "costs": {
     "food": 50,
     "wood": 45,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 95,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Longbow",
      "type": "ranged",
      "damage": 7,
      "speed": 1.625,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.3125,
    "costs": {
     "food": 50,
     "wood": 45,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 95,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Longbow",
      "type": "ranged",
      "damage": 8,
      "speed": 1.625,
      "range": 6,
      "burst": false,
      "modifiers": [
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 8,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "yuan-raider",
  "name": "Yuan Raider",
  "unique": true,
  "civs": [
   "zx"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/yuan-raider-4.png",
  "description": "Extremely swift light cavalry which deals bonus damage to economic units.\n+ Fast move speed\n+ Bonus damage vs Villagers\n- Weak in melee combat\n- Countered by Spearmen\n\nRequires Dynastic Protectors researched at Zhu Xi's Library.",
  "traits": {
   "en": [
    "+ Fast move speed",
    "+ Bonus damage vs Villagers",
    "- Weak in melee combat",
    "- Countered by Spearmen"
   ],
   "de": [
    "+ Hohe Bewegungsgeschwindigkeit",
    "+ Extraschaden gegen Dorfbewohner",
    "- Schwach im Nahkampf",
    "- Konter: Speerkämpfer"
   ]
  },
  "displayClasses": [
   "Light Melee Cavalry"
  ],
  "classes": [
   "cavalry",
   "cavalry_light",
   "horse",
   "melee",
   "military"
  ],
  "category": "kavallerie",
  "hp": 200,
  "armor": {
   "melee": 0,
   "ranged": 4
  },
  "movement": 2,
  "costs": {
   "food": 80,
   "wood": 20,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 22.5
  },
  "weapons": [
   {
    "name": "Sword",
    "type": "melee",
    "damage": 15,
    "speed": 1.625,
    "range": 0.2875,
    "burst": false,
    "modifiers": [
     {
      "value": 5,
      "property": "meleeAttack",
      "groups": [
       [
        "worker"
       ]
      ]
     },
     {
      "value": 10,
      "property": "meleeAttack",
      "groups": [
       [
        "siege"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 200,
    "armor": {
     "melee": 0,
     "ranged": 4
    },
    "movement": 2,
    "costs": {
     "food": 80,
     "wood": 20,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 22.5
    },
    "weapons": [
     {
      "name": "Sword",
      "type": "melee",
      "damage": 15,
      "speed": 1.625,
      "range": 0.2875,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "meleeAttack",
        "groups": [
         [
          "worker"
         ]
        ]
       },
       {
        "value": 10,
        "property": "meleeAttack",
        "groups": [
         [
          "siege"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "yumi-ashigaru",
  "name": "Yumi Ashigaru",
  "unique": true,
  "civs": [
   "ja",
   "sen"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/yumi-ashigaru-2.png",
  "description": "Quick and cheap ranged infantry with good damage vs. unarmored targets.\n+ Increased move speed\n+ Cheaper than Archers\n- Reduced health\n- Weak against high ranged armor targets\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Increased move speed",
    "+ Cheaper than Archers",
    "- Reduced health",
    "- Weak against high ranged armor targets"
   ],
   "de": [
    "+ Erhöhte Bewegungsgeschwindigkeit",
    "+ Günstiger als Bogenschützen",
    "- Reduzierte Gesundheit",
    "- Schwach gegen weit entfernte gepanzerte Ziele"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "archer",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 65,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.375,
  "costs": {
   "food": 30,
   "wood": 35,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 65,
   "popcap": 1,
   "time": 13
  },
  "weapons": [
   {
    "name": "Yumi",
    "type": "ranged",
    "damage": 4,
    "speed": 1.625,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 4,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 65,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 30,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 65,
     "popcap": 1,
     "time": 13
    },
    "weapons": [
     {
      "name": "Yumi",
      "type": "ranged",
      "damage": 4,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "3": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 30,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 65,
     "popcap": 1,
     "time": 13
    },
    "weapons": [
     {
      "name": "Yumi",
      "type": "ranged",
      "damage": 6,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 6,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   },
   "4": {
    "hp": 85,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 30,
     "wood": 35,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 65,
     "popcap": 1,
     "time": 13
    },
    "weapons": [
     {
      "name": "Yumi",
      "type": "ranged",
      "damage": 7,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 7,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "yumi-ashigaru-levy",
  "name": "Yumi Ashigaru Levy",
  "unique": true,
  "civs": [
   "sen"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/yumi-ashigaru-levy-1.png",
  "description": "Quick and cheap ranged infantry with good damage vs. unarmored targets.\n+ Increased move speed\n+ Cheaper than Archers\n- Reduced health\n- Weak against high ranged armor targets\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Increased move speed",
    "+ Cheaper than Archers",
    "- Reduced health",
    "- Weak against high ranged armor targets"
   ],
   "de": [
    "+ Erhöhte Bewegungsgeschwindigkeit",
    "+ Günstiger als Bogenschützen",
    "- Reduzierte Gesundheit",
    "- Schwach gegen weit entfernte gepanzerte Ziele"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "archer",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 65,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.375,
  "costs": {
   "food": 0,
   "wood": 0,
   "gold": 0,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 0,
   "popcap": 1,
   "time": 0
  },
  "weapons": [
   {
    "name": "Yumi",
    "type": "ranged",
    "damage": 4,
    "speed": 1.625,
    "range": 5,
    "burst": false,
    "modifiers": [
     {
      "value": 4,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 4,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 65,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.375,
    "costs": {
     "food": 0,
     "wood": 0,
     "gold": 0,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 0,
     "popcap": 1,
     "time": 0
    },
    "weapons": [
     {
      "name": "Yumi",
      "type": "ranged",
      "damage": 4,
      "speed": 1.625,
      "range": 5,
      "burst": false,
      "modifiers": [
       {
        "value": 4,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 4,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "yumi-bannerman",
  "name": "Yumi Bannerman",
  "unique": true,
  "civs": [
   "ja"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/yumi-bannerman-2.png",
  "description": "Ranged Samurai with an aura that increases damage of ranged infantry. Comes with the Deflective Armor ability that periodically blocks attacks.\n+ Banner drops on death\n+ Fast move speed\n- Weak against high ranged armor targets\n- Countered by Horsemen",
  "traits": {
   "en": [
    "+ Banner drops on death",
    "+ Fast move speed",
    "- Weak against high ranged armor targets",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Banner fällt bei Tod",
    "+ Hohe Bewegungsgeschwindigkeit",
    "- Schwach gegen weit entfernte gepanzerte Ziele",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "archer",
   "armored",
   "heavy",
   "infantry",
   "infantry_light",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "support",
  "hp": 140,
  "armor": {
   "melee": 1,
   "ranged": 1
  },
  "movement": 1.375,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 30,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 120,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Yumi",
    "type": "ranged",
    "damage": 5,
    "speed": 1.625,
    "range": 5.25,
    "burst": false,
    "modifiers": [
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "melee",
        "infantry"
       ]
      ]
     },
     {
      "value": 5,
      "property": "rangedAttack",
      "groups": [
       [
        "light",
        "gunpowder"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "2": {
    "hp": 140,
    "armor": {
     "melee": 1,
     "ranged": 1
    },
    "movement": 1.375,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 30,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 120,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Yumi",
      "type": "ranged",
      "damage": 5,
      "speed": 1.625,
      "range": 5.25,
      "burst": false,
      "modifiers": [
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "melee",
          "infantry"
         ]
        ]
       },
       {
        "value": 5,
        "property": "rangedAttack",
        "groups": [
         [
          "light",
          "gunpowder"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "zhanma-swordsman",
  "name": "Zhanma Swordsman",
  "unique": true,
  "civs": [
   "jin"
  ],
  "minAge": 4,
  "icon": "https://data.aoe4world.com/images/units/zhanma-swordsman-4.png",
  "description": "Elite heavy melee infantry, high damage and durability.\n+ Strong versus cavalry\n- Weak against crossbowmen",
  "traits": {
   "en": [
    "+ Strong versus cavalry",
    "- Weak against crossbowmen"
   ],
   "de": [
    "+ Wirksam gegen Kavallerie"
   ]
  },
  "displayClasses": [
   "Heavy Melee Infantry"
  ],
  "classes": [
   "armored",
   "heavy",
   "infantry",
   "manatarms",
   "melee",
   "melee_infantry",
   "military"
  ],
  "category": "infanterie",
  "hp": 250,
  "armor": {
   "melee": 5,
   "ranged": 5
  },
  "movement": 1.25,
  "costs": {
   "food": 90,
   "wood": 0,
   "gold": 80,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 170,
   "popcap": 1,
   "time": 28
  },
  "weapons": [
   {
    "name": "Zhanmadao",
    "type": "melee",
    "damage": 20,
    "speed": 1.375,
    "range": 0.295,
    "burst": false,
    "modifiers": [
     {
      "value": 12,
      "property": "meleeAttack",
      "groups": [
       [
        "cavalry"
       ]
      ]
     }
    ]
   }
  ],
  "ages": {
   "4": {
    "hp": 250,
    "armor": {
     "melee": 5,
     "ranged": 5
    },
    "movement": 1.25,
    "costs": {
     "food": 90,
     "wood": 0,
     "gold": 80,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 170,
     "popcap": 1,
     "time": 28
    },
    "weapons": [
     {
      "name": "Zhanmadao",
      "type": "melee",
      "damage": 20,
      "speed": 1.375,
      "range": 0.295,
      "burst": false,
      "modifiers": [
       {
        "value": 12,
        "property": "meleeAttack",
        "groups": [
         [
          "cavalry"
         ]
        ]
       }
      ]
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": true,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 },
 {
  "id": "zhuge-nu",
  "name": "Zhuge Nu",
  "unique": false,
  "civs": [
   "by",
   "ch",
   "zx"
  ],
  "minAge": 2,
  "icon": "https://data.aoe4world.com/images/units/zhuge-nu-2.png",
  "description": "Fires bolts with a ferocious damage potential against enemy units.\n+ High rate of fire\n- Ineffective vs high ranged armor targets\n- Countered by Horsemen\n\nMercenary that can be purchased per 5 units for a total of 360 Olive Oil.\n\nThis Mercenary can only be purchased on Mercenary Houses built near a neutral Trade Post that list this unit. The chance of this unit being available on a Trade Post is 20%.",
  "traits": {
   "en": [
    "+ High rate of fire",
    "- Ineffective vs high ranged armor targets",
    "- Countered by Horsemen"
   ],
   "de": [
    "+ Hohe Feuerrate",
    "- Unwirksam gegen weit entfernte gepanzerte Ziele",
    "- Konter: Reiter"
   ]
  },
  "displayClasses": [
   "Light Ranged Infantry"
  ],
  "classes": [
   "crossbowman",
   "infantry",
   "military",
   "ranged",
   "ranged_infantry"
  ],
  "category": "fernkampf",
  "hp": 70,
  "armor": {
   "melee": 0,
   "ranged": 0
  },
  "movement": 1.125,
  "costs": {
   "food": 30,
   "wood": 30,
   "gold": 20,
   "stone": 0,
   "oliveoil": 0,
   "silver": 0,
   "total": 80,
   "popcap": 1,
   "time": 15
  },
  "weapons": [
   {
    "name": "Repeater Crossbow",
    "type": "ranged",
    "damage": 4,
    "speed": 1.75,
    "range": 4.5,
    "burst": false,
    "modifiers": [],
    "burstCount": 3
   }
  ],
  "ages": {
   "2": {
    "hp": 70,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 30,
     "wood": 30,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Repeater Crossbow",
      "type": "ranged",
      "damage": 4,
      "speed": 1.75,
      "range": 4.5,
      "burst": false,
      "modifiers": [],
      "burstCount": 3
     }
    ]
   },
   "3": {
    "hp": 80,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 30,
     "wood": 30,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Repeater Crossbow",
      "type": "ranged",
      "damage": 5,
      "speed": 1.75,
      "range": 4.5,
      "burst": false,
      "modifiers": [],
      "burstCount": 3
     }
    ]
   },
   "4": {
    "hp": 95,
    "armor": {
     "melee": 0,
     "ranged": 0
    },
    "movement": 1.125,
    "costs": {
     "food": 30,
     "wood": 30,
     "gold": 20,
     "stone": 0,
     "oliveoil": 0,
     "silver": 0,
     "total": 80,
     "popcap": 1,
     "time": 15
    },
    "weapons": [
     {
      "name": "Repeater Crossbow",
      "type": "ranged",
      "damage": 6,
      "speed": 1.75,
      "range": 4.5,
      "burst": false,
      "modifiers": [],
      "burstCount": 3
     }
    ]
   }
  },
  "flags": {
   "splash": false,
   "scatter": false,
   "kamikaze": false,
   "antiInfantryMelee": false,
   "brace": false,
   "hpPercentDamage": 0,
   "formation": false
  }
 }
];

export const civilizations = [
 {
  "code": "ab",
  "id": "abbasid_dynasty",
  "name": "Abbasid Dynasty",
  "slug": "abbasid",
  "expansion": "base",
  "classes": "Technology, Camels, City Planning",
  "classesDe": "Technologie, Kamele, Stadtplanung",
  "bonuses": [
   "Research unique technologies that benefit Camels, Military, Religion, Economy, and Trade.",
   "Camel units reduce damage by -20% to nearby enemy horse cavalry.",
   "Mills constructed near Berry Bushes create Orchards, increasing Food capacity by +100.",
   "Gather from Berry Bushes +25% faster but cannot gather from Boar."
  ],
  "bonusesDe": [
   "Erforschen Sie einzigartige Technologien, von denen Kamele, Militär, Religion, Wirtschaft und Handel profitieren.",
   "Kameleinheiten reduzieren den Schaden gegnerischer Kavalleriepferde in der Nähe um 20 %.",
   "In der Nähe von Beerensträuchern errichtete Mühlen erschaffen Gärten, wodurch die Nahrungskapazität um 100 erhöht wird.",
   "Das Sammeln von Beerensträuchern geht 25 % schneller, aber Sie können nichts von Wildschweinen sammeln."
  ]
 },
 {
  "code": "ay",
  "id": "ayyubids",
  "name": "Ayyubids",
  "slug": "ayyubids",
  "expansion": "sultans-ascend",
  "classes": "Adaptable, Camels, City Planning",
  "classesDe": "Anpassungsfähig, Kamele, Stadtplanung",
  "bonuses": [
   "Camel units reduce damage from nearby enemy horse cavalry by -20%.",
   "Mills constructed near Berry Bushes create Orchards, increasing Food capacity by +100.",
   "Gather from Berry Bushes +25% faster but cannot gather from Boar.",
   "Berry carry capacity increased +3."
  ],
  "bonusesDe": [
   "Kameleinheiten reduzieren den Schaden von gegnerischen Kavalleriepferden in der Nähe um -20 %.",
   "In der Nähe von Beerensträuchern errichtete Mühlen erschaffen Gärten, wodurch die Nahrungskapazität um +100 erhöht wird.",
   "Sammeln Sie +25 % schneller von Beerensträuchern, aber es kann nicht von Wildschweinen gesammelt werde.",
   "Die Tragfähigkeit von Beeren wird um +3 erhöht."
  ]
 },
 {
  "code": "by",
  "id": "byzantines",
  "name": "Byzantines",
  "slug": "byzantines",
  "expansion": "sultans-ascend",
  "classes": "City Planning, Mercenaries, Defense",
  "classesDe": "Stadtplanung, Söldner, Verteidigung",
  "bonuses": [
   "Cisterns can be toggled to improve influence of unit production speed, research speed, or building defense. Bonuses improve when connected with Aqueducts.",
   "Field units capable of using various forms of Greek Fire.",
   "Collect bonus Stone from every building constructed.",
   "Harvest Olive Oil that is used to produce Mercenary units."
  ],
  "bonusesDe": [
   "Zisternen können umgeschaltet werden, um den Einfluss der Einheiten-Produktionsrate, der Forschungsrate oder der Gebäudeverteidigung aufzuwerten. Die Boni verbessern sich, wenn die Gebäude mit Aquädukten verbunden werden.",
   "Feldeinheiten, die verschiedene Formen des Griechischen Feuers verwenden können.",
   "Zusätzlicher Stein wird von allen gebauten Gebäuden gesammelt.",
   "Olivenöl ernten, das zur Produktion von Söldnereinheiten verwendet wird."
  ]
 },
 {
  "code": "ch",
  "id": "chinese",
  "name": "Chinese",
  "slug": "chinese",
  "expansion": "base",
  "classes": "Dynasties, Gunpowder, Taxes",
  "classesDe": "Dynastien, Schießpulver, Steuern",
  "bonuses": [
   "Begin in the Tang Dynasty - increasing Scouts line of sight by +30% and provides access to the Village.",
   "Units trained, technologies researched, and resources dropped off generate tax (Gold) that can be collected by Imperial Officials.",
   "Enter a new Dynasty by building both Landmarks from an Age to unlock special bonuses, unique units, and buildings.",
   "Villagers construct defenses +50% faster and all other buildings +100% faster."
  ],
  "bonusesDe": [
   "Beginnen Sie in der Tang-Dynastie – erhöhen Sie die Sichtweite von Spähern um +30 % und erhalten Zugang zum Dorfbewohner.",
   "Einheiten ausgebildet, Technologien entwickelt und Rohstoffe erzeugen Steuern (Gold), die von Imperialen Beamten gesammelt werden können.",
   "Geben Sie eine neue Dynastie ein, indem Sie beide Wahrzeichen eines Zeitalters errichten, um spezielle Boni, einzigartige Einheiten und Gebäude freizuschalten.",
   "Dorfbewohner errichten Verteidigungsanlagen + 50 % schneller und alle anderen Gebäude + 100 % schneller."
  ]
 },
 {
  "code": "de",
  "id": "delhi_sultanate",
  "name": "Delhi Sultanate",
  "slug": "delhi",
  "expansion": "base",
  "classes": "Elephants, Research, Religion",
  "classesDe": "Elefanten, Entwicklung, Religion",
  "bonuses": [
   "Mosque, Scholar, and religious technologies available in the Dark Age (I).",
   "Infantry units are able to construct Palisade Walls.",
   "All technology is free but completes at a much slower rate. Garrison Scholars in Mosques, Madrasas, or Docks to increase research speed.",
   "Technologies being researched can be paused and resumed."
  ],
  "bonusesDe": [
   "Die Moschee, der Gelehrte und religiöse Technologien sind im Dunklen Zeitalter (I) verfügbar.",
   "Infanterieeinheiten sind in der Lage, Palisadenwälle zu bauen.",
   "Alle Technologien sind kostenlos, werden aber viel langsamer abgeschlossen. Quartieren Sie Gelehrte in Moscheen, Madrasas oder Häfen ein, um die Forschungsgeschwindigkeit zu erhöhen.",
   "Technologien, die gerade entwickelt werden, können unterbrochen und wieder aufgenommen werden."
  ]
 },
 {
  "code": "en",
  "id": "english",
  "name": "English",
  "slug": "english",
  "expansion": "base",
  "classes": "Defense, Longbows, Farming",
  "classesDe": "Verteidigung, Langbögen, Landwirtschaft",
  "bonuses": [
   "Town Centers, Outposts, Towers, and Keeps increase attack speed of nearby units by +20% when enemies are in range.",
   "Farms are -50% cheaper to construct — Farms near mills gather +20/25/30/30% faster by Age.",
   "Vanguard Man-at-Arms in the Dark Age (I).",
   "Produce Man-at-Arms +40% faster than other civilizations."
  ],
  "bonusesDe": [
   "Dorfzentren, Außenposten, Türme und Bergfriede erhöhen die Angriffsgeschwindigkeit von Einheiten in der Nähe um +20 %, wenn Gegner in Reichweite sind.",
   "Das Anlegen von Feldern ist um 50 % günstiger. Felder in der Nähe von Mühlen haben je nach Zeitalter eine um +20/25/30/30 % schnellere Sammelrate.",
   "Waffenknecht der Vorhut in der Dunklen Zeit (I).",
   "Bildet Waffenknechte um +40 % schneller aus als andere Zivilisationen."
  ]
 },
 {
  "code": "fr",
  "id": "french",
  "name": "French",
  "slug": "french",
  "expansion": "base",
  "classes": "Trade, Cavalry, Keeps",
  "classesDe": "Handel, Kavallerie, Bergfriede",
  "bonuses": [
   "Royal Knights in the Feudal Age (II).",
   "Town Centers work rate increased per age up +15%, +15%, +20%, +25%.",
   "Resource drop off buildings -50% cheaper.",
   "Economic technologies are -35% cheaper."
  ],
  "bonusesDe": [
   "Königliche Ritter in der Feudalzeit (II).",
   "Die Arbeitsrate von Dorfzentren erhöht sich pro Zeitalter-Aufstieg um +15 %, +15 %, +20 %, +25 %.",
   "Rohstoffsammelgebäude um -50 % günstiger.",
   "Wirtschaftstechnologien sind um -35 % günstiger."
  ]
 },
 {
  "code": "gol",
  "id": "golden_horde",
  "name": "Golden Horde",
  "slug": "goldenhorde",
  "expansion": "dynasties-of-the-east",
  "classes": "Aggression, Cavalry, Horde",
  "classesDe": "Aggressivität, Kavallerie, Horde",
  "bonuses": [
   "Start with maximum population limit.",
   "Units are always recruited in batches.",
   "Stockyards are a unique building that can be worked by 4 villagers and is a food drop-off.",
   "Ovoos can be built on multiple Stone deposits increasing Stone income."
  ],
  "bonusesDe": [
   "Beginnen Sie mit dem maximalen Bevölkerungslimit.",
   "Die Einheiten werden immer in Gruppen rekrutiert.",
   "Die Koppelhöfe sind einzigartige Gebäude, die von 4 Dorfbewohnern betrieben werden können und als Ablieferungsstellen für Nahrung dienen.",
   "Obos können auf mehreren Steinvorkommen errichtet werden, wodurch sie die Steinausbeute erhöhen."
  ]
 },
 {
  "code": "hr",
  "id": "holy_roman_empire",
  "name": "Holy Roman Empire",
  "slug": "hre",
  "expansion": "base",
  "classes": "Infantry, Religion, Defense",
  "classesDe": "Infanterie, Religion, Verteidigung",
  "bonuses": [
   "Place Relics in Outposts, Stone Towers and Keeps for defensive and economic bonuses.",
   "Relics placed in Docks increase ship attack speed by +5% per Relic (Max +25%).",
   "Early Man-at-Arms in the Feudal Age (II).",
   "Infantry move 5% faster in the Dark Age (I) and 10% faster from the Feudal Age (II)."
  ],
  "bonusesDe": [
   "Platzieren Sie Reliquien in Außenposten, Steintürmen und Bergfrieden, um Verteidigungs- und Wirtschaftsboni zu erhalten.",
   "In Häfen platzierte Reliquien erhöhen die Angriffsgeschwindigkeit von Schiffen um +5 % pro Reliquie (maximal +25 %).",
   "Frühe Waffenknechte in der Feudalzeit (II).",
   "Infanterieeinheiten bewegen sich um 5 % schneller in der Dunklen Zeit (I) und um 10 % schneller ab der Feudalzeit (II)."
  ]
 },
 {
  "code": "hl",
  "id": "house_of_lancaster",
  "name": "House of Lancaster",
  "slug": "lancaster",
  "expansion": "knights-of-cross-and-rose",
  "classes": "Manors, Defense, Economy",
  "classesDe": "Landsitze, Verteidigung, Wirtschaft",
  "bonuses": [
   "Villagers gather from sheep +20% faster.",
   "Build Manors to passively generate food and wood.",
   "Town Centers spawn 4 sheep when built.",
   "Keeps grant 3 free Earl's Guards when built."
  ],
  "bonusesDe": [
   "Die Dorfbewohner sammeln Ressourcen von Schafen um 20 % schneller.",
   "Bauen Sie Landsitze, um passiv Nahrung und Holz zu erzeugen.",
   "Dorfzentren produzieren nach dem Bau 4 Schafe.",
   "Bergfriede bringen nach dem Bau 3 kostenlose Grafenwächter."
  ]
 },
 {
  "code": "ja",
  "id": "japanese",
  "name": "Japanese",
  "slug": "japanese",
  "expansion": "sultans-ascend",
  "classes": "Agriculture, Bannermen, Infantry",
  "classesDe": "Landwirtschaft, Bannermänner, Infanterie",
  "bonuses": [
   "Town Centers can be upgraded to improve defenses, harvest rates of nearby Farms, and the production cap of Samurai Bannermen.",
   "Samurai Bannermen provide bonuses to nearby infantry and cavalry.",
   "Samurai have Deflective Armor that can block ranged or melee attacks.",
   "Barracks are cheaper to build."
  ],
  "bonusesDe": [
   "Dorfzentren können aufgewertet werden, um die Verteidigung und die Ernteraten nahegelegener Felder und die Produktionsobergrenze von Samurai-Bannerträgern zu verbessern.",
   "Samurai-Bannerträger bieten Boni für nahe gelegene Infanterieeinheiten und Kavallerie.",
   "Samurai verfügen über Rüstung mit Schussablenkung, die Nahkampf- oder Fernkampfangriffe abblocken kann.",
   "Baracken sind günstiger im Bau."
  ]
 },
 {
  "code": "je",
  "id": "jeanne_darc",
  "name": "Jeanne d'Arc",
  "slug": "jeannedarc",
  "expansion": "sultans-ascend",
  "classes": "Trade, Cavalry, Hero",
  "classesDe": "Handel, Kavallerie, Held",
  "bonuses": [
   "Jeanne d'Arc navigates the Journey of a Hero.",
   "Royal Knights in the Feudal Age (II).",
   "Economic technologies are -35% cheaper.",
   "Trade Posts are revealed on the minimap."
  ],
  "bonusesDe": [
   "Jeanne d’Arc geht auf Heldenreise.",
   "Königliche Ritter in der Feudalzeit (II).",
   "Wirtschaftliche Technologien sind -35 % billiger.",
   "Handelsposten werden auf der Minikarte angezeigt."
  ]
 },
 {
  "code": "jin",
  "id": "jin_dynasty",
  "name": "Jin Dynasty",
  "slug": "jindynasty",
  "expansion": "yue-feis-legacy",
  "classes": "Cavalry, Mounted Villagers, Tributaries",
  "classesDe": "Kavallerie, berittene Dorfbewohner, Tributpflichten",
  "bonuses": [
   "Train up to 20 Mounted Villagers, which gather and move significantly faster than a standard villager.",
   "Build Grasslands near War Stables to quickly produce Cavalry with Horses.",
   "Emissaries can Establish Tributaries and Bribe enemy soldiers.",
   "Tributaries generate Food, improve Trader income by +15%, and increase Mounted Villager build limit by +3."
  ],
  "bonusesDe": [
   "Bilden Sie bis zu 20 Berittene Dorfbewohner aus, die deutlich schneller sammeln und sich deutlich schneller bewegen als ein normaler Dorfbewohner.",
   "Bauen Sie Grasländer in der Nähe von Marställen, um mithilfe von Pferden schnell Kavallerie zu erzeugen.",
   "Abgesandte können die Tributpflicht etablieren und feindliche Soldaten bestechen.",
   "Tributstaaten generieren Nahrung. Sie verbessern außerdem das Händlereinkommen um +15% und erhöhen das Baulimit für Berittene Dorfbewohner um +3."
  ]
 },
 {
  "code": "kt",
  "id": "knights_templar",
  "name": "Knights Templar",
  "slug": "templar",
  "expansion": "knights-of-cross-and-rose",
  "classes": "Pilgrims, Commanderies, Knights",
  "classesDe": "Pilger, Kommende, Ritter",
  "bonuses": [
   "Age Up at the Town Center by establishing a Commanderie.",
   "Commanderies permanently unlock units and bonuses.",
   "Pilgrims generate gold by traveling to Sacred Sites.",
   "Build Fortresses in the Feudal Age."
  ],
  "bonusesDe": [
   "Steigen Sie im Dorfzentrum ins nächste Zeitalter auf, indem Sie eine Kommende errichten.",
   "Kommenden schalten dauerhaft Einheiten und Boni frei.",
   "Pilger erzeugen Gold, indem sie zu geweihten Stätten reisen.",
   "Errichten Sie Festungen im Feudalzeitalter."
  ]
 },
 {
  "code": "mac",
  "id": "macedonian_dynasty",
  "name": "Macedonian Dynasty",
  "slug": "macedonian",
  "expansion": "dynasties-of-the-east",
  "classes": "Varangians, Silver, Technology",
  "classesDe": "Waräger, Silber, Technologie",
  "bonuses": [
   "Villagers extract Silver from Gold and Stone to research unique technologies.",
   "Generate Silver passively on Mining Camps and Town Centers with influence of Varangian Arsenals.",
   "Exceed three tiers of technologies with the Varangian Arsenal by spending Silver.",
   "Access to Early Varangian Guard in the Feudal Age (II)."
  ],
  "bonusesDe": [
   "Die Dorfbewohner gewinnen Silber aus Gold und Steinen, um spezielle Technologien zu entwickeln.",
   "Gewinnen Sie in den Bergarbeiterlagern und Dorfzentren durch den Einfluss der Waräger-Arsenale passiv Silber.",
   "Durchlaufen Sie die drei Technologiestufen mit dem Waräger-Arsenal, indem Sie Silber ausgeben.",
   "Erhalten Sie in der Feudalzeit (II) Zugriff auf die frühe Waräger-Wache."
  ]
 },
 {
  "code": "ma",
  "id": "malians",
  "name": "Malians",
  "slug": "malians",
  "expansion": "base",
  "classes": "Gold Economy, Infantry, Cattle",
  "classesDe": "Goldwirtschaft, Infanterie, Rinder",
  "bonuses": [
   "Construct Pit Mines on Gold Veins to generate Gold without depleting the deposit.",
   "Produce Cattle from Mills in the Dark Age (I). Malian Villagers harvest Food from Cattle faster than other civilizations or they can be garrisoned in a Cattle Ranch for Food over time.",
   "Musofadi units can use the Activate Stealth ability to setup ambush attacks.",
   "Five unique units with a different take on the counter system."
  ],
  "bonusesDe": [
   "Bauen Sie Baugruben auf Goldadern, um Gold zu gewinnen, ohne das Vorkommen zu erschöpfen.",
   "Züchten Sie Rinder aus Mühlen in der Dunklen Zeit (I). Rinder können schneller von malischen Dorfbewohnern zu Nahrung verarbeitet werden, als von anderen Zivilisationen, oder sie können in einer Rinderfarm als kontinuierliche Nahrungsquelle einquartiert werden.",
   "Musofadi-Einheiten können die Fähigkeit „Tarnung aktivieren\" nutzen, um Angriffe aus dem Hinterhalt auszuführen.",
   "Fünf einzigartige Einheiten mit einer anderen Herangehensweise an das Kontersystem."
  ]
 },
 {
  "code": "mo",
  "id": "mongols",
  "name": "Mongols",
  "slug": "mongols",
  "expansion": "base",
  "classes": "Aggression, Cavalry, Nomadic",
  "classesDe": "Aggressivität, Kavallerie, Nomadentum",
  "bonuses": [
   "Start with a packed Ger, maximum population limit, and no need for Houses.",
   "All buildings can be packed up and redeployed to a new location.",
   "Plunder +25 Food and Gold by igniting or destroying enemy buildings under construction.",
   "Stables available in the Dark Age (I)."
  ],
  "bonusesDe": [
   "Beginnen Sie mit gepacktem Ger, maximalem Bevölkerungslimit, Häuser sind nicht notwendig.",
   "Alle Gebäude können eingepackt und an anderer Stelle wiederaufgebaut werden.",
   "Plündern Sie +25 Nahrung und Gold, wenn Sie ein unfertiges gegnerisches Gebäude in Brand setzen oder zerstören.",
   "Ställe in der Dunklen Zeit (I) verfügbar."
  ]
 },
 {
  "code": "od",
  "id": "order_of_the_dragon",
  "name": "Order of the Dragon",
  "slug": "orderofthedragon",
  "expansion": "sultans-ascend",
  "classes": "Quality, Infantry, Defense",
  "classesDe": "Qualität, Infanterie, Verteidigung",
  "bonuses": [
   "Villagers carry +40% more resources, gather +27% faster, and construct and repair buildings +20% faster.",
   "Infantry and cavalry units are much stronger, but also more expensive to produce and take twice the population",
   "Place Relics in Outposts, Stone Towers and Keeps for defensive and economic bonuses.",
   "Relics placed in Docks increase ship attack speed by +5% per Relic (Max +20%)."
  ],
  "bonusesDe": [
   "Dorfbewohner tragen +40 % mehr Ressourcen, sammeln +27 % schneller und bauen und reparieren Gebäude +20 % schneller.",
   "Infanterie- und Kavallerieeinheiten sind viel stärker, aber auch teurer in der Produktion und benötigen die doppelte Bevölkerungszahl",
   "Reliquien können in Außenposten, Steintürmen und Bergfrieden platziert werden, um defensive und wirtschaftliche Boni zu erhalten.",
   "Reliquien, die in Häfen platziert werden, erhöhen die Angriffsgeschwindigkeit von Schiffen um +5 % pro Reliquie (max. +20 %)."
  ]
 },
 {
  "code": "ot",
  "id": "ottomans",
  "name": "Ottomans",
  "slug": "ottomans",
  "expansion": "base",
  "classes": "Imperial Council, Military Schools, Siege",
  "classesDe": "Reichsrat, Militärschulen, Belagerung",
  "bonuses": [
   "Training units and advancing the ages grant experience towards Vizier Points, the higher cost of the action, the more experience is earned. Gain up to five Vizier Points and spend them to unlock powerful unique Ottoman bonuses.",
   "Military Schools can produce units continuously at no cost.",
   "Influence from Blacksmiths and Universities provide increased military unit production speeds after each age up.",
   "Military and technology buildings are cheaper."
  ],
  "bonusesDe": [
   "Die Ausbildung von Einheiten und Fortschritte hinsichtlich der Zeitalter gewähren Erfahrung für Wesir-Punkte. Je höher die Kosten einer Aktion, desto mehr Erfahrung wird gewährt. Sammle bis zu fünf Wesir-Punkte und gib diese aus, um mächtige, einzigartige osmanische Boni freizuschalten.",
   "Militärschulen können kontinuierlich und kostenlos Einheiten produzieren.",
   "Der Einfluss von Schmieden und Universitäten sorgt für erhöhte Produktionsraten für militärische Einheiten nach jedem Zeitalter-Fortschritt.",
   "Militär- und Technologiegebäude sind billiger."
  ]
 },
 {
  "code": "ru",
  "id": "rus",
  "name": "Rus",
  "slug": "rus",
  "expansion": "base",
  "classes": "Expansion, Cavalry, Hunting",
  "classesDe": "Expansion, Kavallerie, Jagd",
  "bonuses": [
   "Construct Fortified Palisade Walls with +100% health.",
   "Construct Wooden Fortresses — improved Outposts with +100% health and +3 garrison slots.",
   "Construct Hunting Cabins — improved Mills that produce Scouts and generate Gold from nearby forests.",
   "Gathering from animals earns a bounty of Gold — increased bounty provides economic bonuses to Villagers and Hunting Cabins."
  ],
  "bonusesDe": [
   "Errichten Sie Verstärkte Palisadenwälle mit +100 % Gesundheit.",
   "Errichten Sie Hölzernen Festungen, verbesserte Außenposten mit +100 % Gesundheit und +3 Einquartierungsplätzen.",
   "Errichten Sie Jagdhütten – verbesserte Mühlen, die Späher ausbilden und Gold aus nahegelegenen Wäldern generieren.",
   "Sammeln von Tieren bringt Goldprämien ein – vermehrte Prämien bieten wirtschaftliche Boni für Dorfbewohner und Jagdhütten."
  ]
 },
 {
  "code": "sco",
  "id": "scots",
  "name": "Scots",
  "slug": "scots",
  "expansion": "raiders-of-the-north",
  "classes": "Infantry, Defense, Mustering",
  "classesDe": "Infanterie, Verteidigung, Mustern",
  "bonuses": [
   "Ghillies can stealth in the open.",
   "Infantry have vision and movement speed bonuses while in Stealth Forests.",
   "Tower Houses replace Outposts, produce Highland Cattle, and increase population.",
   "Highland Cattle graze at Berry Bushes to gather Food over time."
  ],
  "bonusesDe": [
   "Ghillies können sich im offenen Gelände tarnen.",
   "Infanterieeinheiten erhalten Sicht- und Bewegungsgeschwindigkeitsboni in Waldtarnungen.",
   "Tower Houses ersetzen Außenposten, erzeugen Hochlandrinder und erhöhen die Bevölkerung.",
   "Hochlandrinder grasen an Beerensträuchern, um mit der Zeit Nahrung zu sammeln."
  ]
 },
 {
  "code": "sen",
  "id": "sengoku_daimyo",
  "name": "Sengoku Daimyo",
  "slug": "sengoku",
  "expansion": "dynasties-of-the-east",
  "classes": "Agriculture, Daimyo, City Planning",
  "classesDe": "Landwirtschaft, Daimyo, Stadtplanung",
  "bonuses": [
   "Daimyo Estates can be dedicated to a clan to provide bonuses to melee infantry, cavalry or ranged infantry.",
   "Farmhouses are Food drop-off sites in addition to providing Population.",
   "The Matsuri is a unique early Market that can recruit Yatai which can passively gather food from nearby Food sources.",
   "Forges are Gold and Stone drop-off sites in addition to containing military upgrades."
  ],
  "bonusesDe": [
   "Daimyo-Anwesen können einem Clan gewidmet werden, um Nahkampf-Infanterieeinheiten, Kavallerie oder Fernkampf-Infanterieeinheiten Boni zu gewähren.",
   "Bauernhäuser sind Ablieferungsstellen und erhöhen die Bevölkerung.",
   "Der Matsuri ist der Vorläufer eines Marktplatzes, der Yatai rekrutieren kann, die von Nahrungsquellen in der Nähe passiv Nahrung sammeln können.",
   "Schmieden sind Ablieferungsstellen für Gold und Steine und beinhalten zusätzliche Militär-Weiterentwicklungen."
  ]
 },
 {
  "code": "tug",
  "id": "tughlaq_dynasty",
  "name": "Tughlaq Dynasty",
  "slug": "tughlaq",
  "expansion": "dynasties-of-the-east",
  "classes": "Elephants, Forts, Governors",
  "classesDe": "Elefanten, Forts, Regierungen",
  "bonuses": [
   "Town Centers, Worker Elephants, and Docks provide bonus resources when Villagers drop off.",
   "Worker Elephants move freely and act as universal resource drop-offs.",
   "All technology is more expensive but research near instantly.",
   "Tughlaqabad Forts act as Keeps and are available from the Feudal Age (II)."
  ],
  "bonusesDe": [
   "Dorfzentren, Arbeitselefanten und Häfen bringen zusätzliche Rohstoffe, wenn Dorfbewohner dort etwas abliefern.",
   "Arbeitselefanten können sich frei bewegen und fungieren als universelle Ablieferungsstellen.",
   "Alle Technologien sind teurer, werden aber praktisch ohne Verzögerung entwickelt.",
   "Tughlaqabad-Forts fungieren als Bergfriede und sind ab der Feudalzeit (II) verfügbar."
  ]
 },
 {
  "code": "vik",
  "id": "vikings",
  "name": "Vikings",
  "slug": "vikings",
  "expansion": "raiders-of-the-north",
  "classes": "Longhouses, Infantry, Sagas",
  "classesDe": "Langhäuser, Infanterieeinheiten, Sagas",
  "bonuses": [
   "Sagas can grant bonuses by accomplishing various quests.",
   "Villagers are automatically recruited from Town Centers up to the Villager Capacity which can be increased by building Longhouses.",
   "Longhouses can be upgraded with various attachments and recruit Bondi.",
   "The Völur unit can increase the production speed of Longhouses or set up Sacred Groves on Relics."
  ],
  "bonusesDe": [
   "Sagas können Boni gewähren, indem verschiedene Aufgaben erfüllt werden.",
   "Dorfbewohner werden automatisch aus den Dorfzentren rekrutiert, bis zum Dorfbewohner-Limit, das durch den Bau von Langhäusern erhöht werden kann.",
   "Langhäuser können mit verschiedenen Anbauten aufgewertet werden und rekrutieren Bondi.",
   "Die Völur-Einheit kann die Produktionsgeschwindigkeit von Langhäusern erhöhen oder auf Reliquien Heilige Haine errichten."
  ]
 },
 {
  "code": "zx",
  "id": "zhu_xis_legacy",
  "name": "Zhu Xi's Legacy",
  "slug": "zhuxi",
  "expansion": "sultans-ascend",
  "classes": "Dynasties, Taxes, Technology",
  "classesDe": "Dynastien, Steuern, Technologie",
  "bonuses": [
   "Begin in the Tang Dynasty - Landmark costs are reduced by -15% and the Village is unlocked.",
   "Enter a new Dynasty by building both Landmarks from an Age to unlock special bonuses and buildings.",
   "Units trained, technologies researched, and resources dropped off generate tax (Gold) that can be collected by Imperial Officials.",
   "Unique technologies massively upgrade Imperial Officials, unlock new units and boost military units."
  ],
  "bonusesDe": [
   "Beginnen Sie in der Tang-Dynastie – die Kosten für Wahrzeichen werden um -15 % reduziert und das Dorf wird freigeschaltet.",
   "Beginnen Sie eine neue Dynastie, indem Sie beide Wahrzeichen eines Zeitalters bauen, um spezielle Boni und Gebäude freizuschalten.",
   "Ausgebildete Einheiten, erforschteTechnologien und abgelieferte Rohstoffe generieren Steuern (Gold), die von Reichsbeamten erhoben werden können.",
   "Einzigartige Technologien werten Reichsbeamte erheblich auf, schalten neue Einheiten frei und verstärken militärische Einheiten."
  ]
 }
];
