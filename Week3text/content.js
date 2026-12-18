const storyLines = ["It is a bright day. A brave knight rides a white goat. He can see a big castle.", "Gentle Cindy is sad. A green dragon has her cake!", "The knight has a plan. He gets a rope, a knife and a big red bag.", "He can see the dragon by the lake. The dragon has the cake on a blue plate.", "The knight is brave, but he can see a tear. The dragon is sad.", "“Why do you cry?”\n\n“I can bake a cake, but I cannot read!”", "The knight gets a book. Cindy, the knight and the dragon sit by the lake.\n\nThey read the book and eat the cake!"];
const edition = {
  "title": "The Brave Knight and the Magic Cake",
  "scenes": [
    {
      "image": "scene1",
      "width": 1200,
      "height": 675,
      "groups": [
        [
          0,
          1
        ]
      ],
      "alt": "Сцена 1",
      "audio": "assets/audio/scene_01.mp3"
    },
    {
      "image": "scene2",
      "width": 1200,
      "height": 675,
      "groups": [
        [
          1,
          2
        ]
      ],
      "alt": "Сцена 2",
      "audio": "assets/audio/scene_02.mp3"
    },
    {
      "image": "scene3",
      "width": 1200,
      "height": 675,
      "groups": [
        [
          2,
          3
        ]
      ],
      "alt": "Сцена 3",
      "audio": "assets/audio/scene_03.mp3"
    },
    {
      "image": "scene4",
      "width": 1200,
      "height": 675,
      "groups": [
        [
          3,
          4
        ]
      ],
      "alt": "Сцена 4",
      "audio": "assets/audio/scene_04.mp3"
    },
    {
      "image": "scene5",
      "width": 1200,
      "height": 675,
      "groups": [
        [
          4,
          5
        ]
      ],
      "alt": "Сцена 5",
      "audio": "assets/audio/scene_05.mp3"
    },
    {
      "image": "scene6",
      "width": 1200,
      "height": 675,
      "groups": [
        [
          5,
          6
        ]
      ],
      "alt": "Сцена 6",
      "audio": "assets/audio/scene_06.mp3"
    },
    {
      "image": "scene7",
      "width": 1536,
      "height": 1024,
      "groups": [
        [
          6,
          7
        ]
      ],
      "alt": "Рыцарь, Синди и дракон читают книгу и едят торт у озера",
      "audio": "assets/audio/scene_07.mp3"
    }
  ],
  "translation": {
    "title": "Храбрый рыцарь и волшебный торт",
    "paragraphs": [
      "Стоит ясный солнечный день. Храбрый рыцарь едет верхом на белой козе. Он видит большой замок.",
      "Прекрасная Синди грустит. Её торт забрал зелёный дракон!",
      "У рыцаря есть план. Он берёт верёвку, нож и большую красную сумку.",
      "Он видит дракона у озера. У дракона на синей тарелке лежит торт.",
      "Рыцарь храбрый, но вдруг он замечает слезу. Дракон грустит.",
      "— Почему ты плачешь?\n\n— Я умею печь торты, но не умею читать!",
      "Рыцарь достаёт книгу. Синди, рыцарь и дракон сидят у озера.\n\nОни читают книгу и едят торт!"
    ]
  },
  "wordAudio": {
    "knight": "assets/audio/knight.mp3",
    "cake": "assets/audio/cake.mp3",
    "bright": "assets/audio/bright.mp3",
    "goat": "assets/audio/goat.mp3",
    "he": "assets/audio/he.mp3",
    "gentle": "assets/audio/gentle.mp3",
    "cindy": "assets/audio/cindy.mp3",
    "green": "assets/audio/green.mp3",
    "knife": "assets/audio/knife.mp3",
    "by": "assets/audio/by.mp3",
    "blue": "assets/audio/blue.mp3",
    "cry": "assets/audio/cry.mp3",
    "book": "assets/audio/book.mp3",
    "a": "assets/audio/a.wav",
    "and": "assets/audio/and.mp3",
    "bag": "assets/audio/bag.mp3",
    "big": "assets/audio/big.mp3",
    "can": "assets/audio/can.mp3",
    "eat": "assets/audio/eat.mp3",
    "gets": "assets/audio/gets.wav",
    "has": "assets/audio/has.mp3",
    "is": "assets/audio/is.mp3",
    "it": "assets/audio/it.mp3",
    "lake": "assets/audio/lake.mp3",
    "on": "assets/audio/on.mp3",
    "plan": "assets/audio/plan.wav",
    "red": "assets/audio/red.mp3",
    "rope": "assets/audio/rope.mp3",
    "see": "assets/audio/see.mp3",
    "sit": "assets/audio/sit.mp3",
    "the": "assets/audio/the.mp3",
    "i": "assets/audio/i.mp3",
    "sad": "assets/audio/sad.mp3",
    "cannot": "assets/audio/cannot.mp3",
    "read": "assets/audio/read.mp3",
    "white": "assets/audio/white.mp3",
    "bake": "assets/audio/bake.mp3",
    "plate": "assets/audio/plate.mp3",
    "day": "assets/audio/day.mp3",
    "brave": "assets/audio/brave.mp3",
    "magic": "assets/audio/magic.mp3",
    "rides": "assets/audio/rides.mp3",
    "castle": "assets/audio/castle.mp3",
    "dragon": "assets/audio/dragon.mp3",
    "her": "assets/audio/her.mp3",
    "but": "assets/audio/but.mp3",
    "tear": "assets/audio/tear.mp3",
    "why": "assets/audio/why.mp3",
    "do": "assets/audio/do.mp3",
    "you": "assets/audio/you.mp3",
    "they": "assets/audio/they.mp3"
  },
  "rules": {
    "igh": [
      "igh",
      "Три буквы вместе дают /aɪ/.",
      [
        "bright",
        "knight"
      ],
      "ai",
      null
    ],
    "kn": [
      "kn",
      "В начале этих слов k молчит. Слышен только /n/.",
      [
        "knight",
        "knife"
      ],
      "n",
      null
    ],
    "ee": [
      "ee",
      "Читаем вместе /iː/.",
      [
        "see",
        "green"
      ],
      "ee",
      null
    ],
    "ea": [
      "ea",
      "В этих словах слышим /iː/. Здесь read означает «читают».",
      [
        "eat",
        "read"
      ],
      "ee",
      null
    ],
    "soft": [
      "c",
      "Перед i в имени Cindy буква c читается /s/.",
      [
        "cindy"
      ],
      "s",
      null
    ],
    "gentle": [
      "g",
      "В gentle и magic буква g звучит /dʒ/. В gets звучит /ɡ/.",
      [
        "gentle",
        "gets"
      ],
      "j",
      null
    ],
    "longi": [
      "i … e",
      "Последняя e молчит. Буква i звучит /aɪ/.",
      [
        "knife",
        "white"
      ],
      "ai",
      null
    ],
    "lasty": [
      "y",
      "В этих коротких словах y на конце звучит /aɪ/.",
      [
        "by",
        "cry"
      ],
      "ai",
      null
    ],
    "magic-a": [
      "a … e",
      "Буква a читается /eɪ/. Конечная e молчит.",
      [
        "brave",
        "cake",
        "lake",
        "bake",
        "plate"
      ],
      "magic-a",
      null
    ],
    "magic-o": [
      "o … e",
      "Буква o читается /əʊ/. Конечная e молчит.",
      [
        "rope"
      ],
      "magic-o",
      null
    ],
    "oo-short": [
      "oo · /ʊ/",
      "Короткая стрелка означает короткий звук /ʊ/.",
      [
        "book"
      ],
      "oo-short",
      null
    ]
  },
  "marks": {
    "bright": [
      [
        2,
        3,
        "igh"
      ]
    ],
    "knight": [
      [
        0,
        2,
        "kn"
      ],
      [
        2,
        3,
        "igh"
      ]
    ],
    "knife": [
      [
        0,
        2,
        "kn"
      ],
      [
        2,
        1,
        "longi"
      ],
      [
        4,
        1,
        "longi"
      ]
    ],
    "see": [
      [
        1,
        2,
        "ee"
      ]
    ],
    "green": [
      [
        2,
        2,
        "ee"
      ]
    ],
    "eat": [
      [
        0,
        2,
        "ea"
      ]
    ],
    "read": [
      [
        1,
        2,
        "ea"
      ]
    ],
    "cindy": [
      [
        0,
        1,
        "soft"
      ]
    ],
    "gentle": [
      [
        0,
        1,
        "gentle"
      ]
    ],
    "magic": [
      [
        2,
        1,
        "gentle"
      ]
    ],
    "white": [
      [
        2,
        1,
        "longi"
      ],
      [
        4,
        1,
        "longi"
      ]
    ],
    "rides": [
      [
        1,
        1,
        "longi"
      ],
      [
        3,
        1,
        "longi"
      ]
    ],
    "by": [
      [
        1,
        1,
        "lasty"
      ]
    ],
    "cry": [
      [
        2,
        1,
        "lasty"
      ]
    ],
    "why": [
      [
        2,
        1,
        "lasty"
      ]
    ],
    "brave": [
      [
        2,
        1,
        "magic-a"
      ],
      [
        4,
        1,
        "magic-a"
      ]
    ],
    "cake": [
      [
        1,
        1,
        "magic-a"
      ],
      [
        3,
        1,
        "magic-a"
      ]
    ],
    "lake": [
      [
        1,
        1,
        "magic-a"
      ],
      [
        3,
        1,
        "magic-a"
      ]
    ],
    "bake": [
      [
        1,
        1,
        "magic-a"
      ],
      [
        3,
        1,
        "magic-a"
      ]
    ],
    "plate": [
      [
        2,
        1,
        "magic-a"
      ],
      [
        4,
        1,
        "magic-a"
      ]
    ],
    "rope": [
      [
        1,
        1,
        "magic-o"
      ],
      [
        3,
        1,
        "magic-o"
      ]
    ],
    "book": [
      [
        1,
        2,
        "oo-short"
      ]
    ]
  },
  "narration": {
    "src": "assets/audio/full_story.mp3",
    "titleStart": 0,
    "starts": [
      2.974,
      10.386041666666667,
      15.499875,
      21.572708333333335,
      27.52475,
      33.20979166666667,
      38.71604166666667
    ],
    "duration": 47.184,
    "tracks": [
      {
        "start": 0.0,
        "cues": [
          [
            120,
            260
          ],
          [
            260,
            590
          ],
          [
            590,
            930
          ],
          [
            930,
            1040
          ],
          [
            1040,
            1130
          ],
          [
            1130,
            1510
          ],
          [
            1510,
            2060
          ]
        ]
      },
      {
        "start": 2.974,
        "cues": [
          [
            100,
            210
          ],
          [
            210,
            330
          ],
          [
            330,
            400
          ],
          [
            400,
            790
          ],
          [
            790,
            1160
          ],
          [
            2200,
            2310
          ],
          [
            2310,
            2610
          ],
          [
            2610,
            2940
          ],
          [
            2940,
            3280
          ],
          [
            3280,
            3410
          ],
          [
            3410,
            3690
          ],
          [
            3690,
            4040
          ],
          [
            5100,
            5220
          ],
          [
            5220,
            5400
          ],
          [
            5400,
            5630
          ],
          [
            5630,
            5710
          ],
          [
            5710,
            5970
          ],
          [
            5970,
            6470
          ]
        ]
      },
      {
        "start": 10.386041666666667,
        "cues": [
          [
            120,
            530
          ],
          [
            530,
            910
          ],
          [
            910,
            1090
          ],
          [
            1090,
            1520
          ],
          [
            2540,
            2630
          ],
          [
            2630,
            2980
          ],
          [
            2980,
            3330
          ],
          [
            3330,
            3490
          ],
          [
            3490,
            3700
          ],
          [
            3700,
            4170
          ]
        ]
      },
      {
        "start": 15.499875,
        "cues": [
          [
            110,
            230
          ],
          [
            230,
            500
          ],
          [
            500,
            630
          ],
          [
            630,
            760
          ],
          [
            760,
            1200
          ],
          [
            2240,
            2350
          ],
          [
            2350,
            2610
          ],
          [
            2610,
            2700
          ],
          [
            2700,
            3100
          ],
          [
            3300,
            3390
          ],
          [
            3390,
            3800
          ],
          [
            3950,
            4080
          ],
          [
            4080,
            4160
          ],
          [
            4160,
            4360
          ],
          [
            4360,
            4680
          ],
          [
            4680,
            5100
          ]
        ]
      },
      {
        "start": 21.572708333333335,
        "cues": [
          [
            130,
            250
          ],
          [
            250,
            430
          ],
          [
            430,
            640
          ],
          [
            640,
            730
          ],
          [
            730,
            1140
          ],
          [
            1140,
            1270
          ],
          [
            1270,
            1390
          ],
          [
            1390,
            1860
          ],
          [
            2940,
            3050
          ],
          [
            3050,
            3400
          ],
          [
            3400,
            3620
          ],
          [
            3620,
            3730
          ],
          [
            3730,
            4060
          ],
          [
            4060,
            4160
          ],
          [
            4160,
            4230
          ],
          [
            4230,
            4560
          ],
          [
            4560,
            5020
          ]
        ]
      },
      {
        "start": 27.52475,
        "cues": [
          [
            110,
            240
          ],
          [
            240,
            500
          ],
          [
            500,
            680
          ],
          [
            680,
            1060
          ],
          [
            1340,
            1470
          ],
          [
            1470,
            1590
          ],
          [
            1590,
            1790
          ],
          [
            1790,
            1970
          ],
          [
            1970,
            2060
          ],
          [
            2060,
            2530
          ],
          [
            3590,
            3720
          ],
          [
            3720,
            4090
          ],
          [
            4090,
            4280
          ],
          [
            4280,
            4750
          ]
        ]
      },
      {
        "start": 33.20979166666667,
        "cues": [
          [
            100,
            360
          ],
          [
            360,
            470
          ],
          [
            470,
            600
          ],
          [
            600,
            1040
          ],
          [
            2250,
            2370
          ],
          [
            2370,
            2520
          ],
          [
            2520,
            2800
          ],
          [
            2800,
            2880
          ],
          [
            2880,
            3160
          ],
          [
            3440,
            3580
          ],
          [
            3580,
            3700
          ],
          [
            3700,
            4180
          ],
          [
            4180,
            4580
          ]
        ]
      },
      {
        "start": 38.71604166666667,
        "cues": [
          [
            110,
            230
          ],
          [
            230,
            460
          ],
          [
            460,
            710
          ],
          [
            710,
            800
          ],
          [
            800,
            1170
          ],
          [
            2200,
            2630
          ],
          [
            2780,
            2900
          ],
          [
            2900,
            3280
          ],
          [
            3390,
            3520
          ],
          [
            3520,
            3610
          ],
          [
            3610,
            4000
          ],
          [
            4000,
            4200
          ],
          [
            4200,
            4330
          ],
          [
            4330,
            4440
          ],
          [
            4440,
            4870
          ],
          [
            5940,
            6070
          ],
          [
            6070,
            6270
          ],
          [
            6270,
            6400
          ],
          [
            6400,
            6660
          ],
          [
            6660,
            6780
          ],
          [
            6780,
            6970
          ],
          [
            6970,
            7100
          ],
          [
            7100,
            7560
          ]
        ]
      }
    ]
  },
  "reward": {
    "fantastic": "assets/audio/fantastic.mp3",
    "well-done": "assets/audio/well-done.mp3",
    "wow": "assets/audio/wow.mp3",
    "win": "assets/audio/win.mp3"
  },
  "finalArt": true
};