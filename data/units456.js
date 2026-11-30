// Units 4, 5 & 6 test practice (Power Up 2): houses, animals, weather,
// comparatives, superlatives, possessive pronouns, above/below/near/opposite.
// Original questions written from the school's test notice. Each run picks a
// fresh random set from these banks.
;(function (g) {
  const D = (g.SC_DATA = g.SC_DATA || {})
  D.units456 = {
    "title": "Units 4, 5 & 6 · Test practice",
    "counts": {
      "listening": 4,
      "vocabulary": 6,
      "grammar": 8,
      "reading": 1,
      "writing": 3
    },
    "items": {
      "listening": [
        {
          "type": "pick",
          "audio": "It's sunny and hot today.",
          "prompt": "Listen and choose.",
          "options": [
            "sunny",
            "rainy",
            "snowy"
          ],
          "answer": "sunny"
        },
        {
          "type": "pick",
          "audio": "Take your umbrella. It's raining.",
          "prompt": "Listen and choose.",
          "options": [
            "raining",
            "snowing",
            "windy"
          ],
          "answer": "raining"
        },
        {
          "type": "pick",
          "audio": "It's very windy. Hold your hat!",
          "prompt": "Listen and choose.",
          "options": [
            "windy",
            "cloudy",
            "foggy"
          ],
          "answer": "windy"
        },
        {
          "type": "pick",
          "audio": "It's snowing and it's very cold.",
          "prompt": "Listen and choose.",
          "options": [
            "cold and snowy",
            "hot and sunny",
            "warm and cloudy"
          ],
          "answer": "cold and snowy"
        },
        {
          "type": "pick",
          "audio": "My bedroom is on the second floor.",
          "prompt": "Listen and choose.",
          "options": [
            "first floor",
            "second floor",
            "third floor"
          ],
          "answer": "second floor"
        },
        {
          "type": "pick",
          "audio": "We keep our bikes in the basement.",
          "prompt": "Listen and choose.",
          "options": [
            "in the basement",
            "on the roof",
            "on the balcony"
          ],
          "answer": "in the basement"
        },
        {
          "type": "pick",
          "audio": "The cat is on the roof!",
          "prompt": "Listen and choose.",
          "options": [
            "on the roof",
            "in the lift",
            "upstairs"
          ],
          "answer": "on the roof"
        },
        {
          "type": "pick",
          "audio": "The whale is the biggest animal.",
          "prompt": "Listen and choose.",
          "options": [
            "the whale",
            "the elephant",
            "the giraffe"
          ],
          "answer": "the whale"
        },
        {
          "type": "pick",
          "audio": "The giraffe has got the longest neck.",
          "prompt": "Listen and choose.",
          "options": [
            "the giraffe",
            "the snake",
            "the zebra"
          ],
          "answer": "the giraffe"
        },
        {
          "type": "pick",
          "audio": "Look! There's a rainbow in the sky.",
          "prompt": "Listen and choose.",
          "options": [
            "a rainbow",
            "a cloud",
            "the snow"
          ],
          "answer": "a rainbow"
        },
        {
          "type": "pick",
          "audio": "The cow and the sheep live on the farm.",
          "prompt": "Listen and choose.",
          "options": [
            "on the farm",
            "in the sea",
            "in the town centre"
          ],
          "answer": "on the farm"
        },
        {
          "type": "pick",
          "audio": "The bird is above the tree.",
          "prompt": "Listen and choose.",
          "options": [
            "above",
            "below",
            "opposite"
          ],
          "answer": "above"
        },
        {
          "type": "pick",
          "audio": "The bank is opposite the park.",
          "prompt": "Listen and choose.",
          "options": [
            "opposite",
            "near",
            "below"
          ],
          "answer": "opposite"
        },
        {
          "type": "pick",
          "audio": "This pencil is mine.",
          "prompt": "Listen and choose.",
          "options": [
            "mine",
            "yours",
            "hers"
          ],
          "answer": "mine"
        }
      ],
      "vocabulary": [
        {
          "type": "mcq",
          "prompt": "☀️ It's ___.",
          "options": [
            "sunny",
            "cloudy",
            "snowy"
          ],
          "answer": "sunny"
        },
        {
          "type": "mcq",
          "prompt": "☁️ It's ___.",
          "options": [
            "cloudy",
            "sunny",
            "windy"
          ],
          "answer": "cloudy"
        },
        {
          "type": "mcq",
          "prompt": "🌧️ It's ___.",
          "options": [
            "raining",
            "snowing",
            "hot"
          ],
          "answer": "raining"
        },
        {
          "type": "mcq",
          "prompt": "❄️ It's ___.",
          "options": [
            "snowing",
            "raining",
            "sunny"
          ],
          "answer": "snowing"
        },
        {
          "type": "mcq",
          "prompt": "💨 It's ___.",
          "options": [
            "windy",
            "foggy",
            "hot"
          ],
          "answer": "windy"
        },
        {
          "type": "mcq",
          "prompt": "🥵 In summer it's ___.",
          "options": [
            "hot",
            "cold",
            "snowy"
          ],
          "answer": "hot"
        },
        {
          "type": "mcq",
          "prompt": "🥶 In winter it's ___.",
          "options": [
            "cold",
            "hot",
            "sunny"
          ],
          "answer": "cold"
        },
        {
          "type": "match",
          "prompt": "Match the weather.",
          "pairs": [
            {
              "left": "☀️",
              "right": "sunny"
            },
            {
              "left": "🌧️",
              "right": "rainy"
            },
            {
              "left": "❄️",
              "right": "snowy"
            },
            {
              "left": "💨",
              "right": "windy"
            },
            {
              "left": "☁️",
              "right": "cloudy"
            }
          ]
        },
        {
          "type": "mcq",
          "prompt": "🌈 Look! It's a ___.",
          "options": [
            "rainbow",
            "cloud",
            "snow"
          ],
          "answer": "rainbow"
        },
        {
          "type": "mcq",
          "prompt": "⛈️ Rain, wind and clouds. The weather is ___!",
          "options": [
            "terrible",
            "sunny",
            "hot"
          ],
          "answer": "terrible"
        },
        {
          "type": "mcq",
          "prompt": "☁️ There's a big ___ in the sky.",
          "options": [
            "cloud",
            "rainbow",
            "sun"
          ],
          "answer": "cloud"
        },
        {
          "type": "match",
          "prompt": "Match the words.",
          "pairs": [
            {
              "left": "sun",
              "right": "sunny"
            },
            {
              "left": "rain",
              "right": "rainy"
            },
            {
              "left": "wind",
              "right": "windy"
            },
            {
              "left": "cloud",
              "right": "cloudy"
            },
            {
              "left": "snow",
              "right": "snowy"
            }
          ]
        },
        {
          "type": "mcq",
          "prompt": "The top of a house is the ___.",
          "options": [
            "roof",
            "basement",
            "stairs"
          ],
          "answer": "roof"
        },
        {
          "type": "mcq",
          "prompt": "The room under the ground is the ___.",
          "options": [
            "basement",
            "balcony",
            "roof"
          ],
          "answer": "basement"
        },
        {
          "type": "mcq",
          "prompt": "You go up and down the ___.",
          "options": [
            "stairs",
            "roof",
            "village"
          ],
          "answer": "stairs"
        },
        {
          "type": "mcq",
          "prompt": "In a tall building you can take the ___.",
          "options": [
            "lift",
            "basement",
            "garden"
          ],
          "answer": "lift"
        },
        {
          "type": "mcq",
          "prompt": "A small town in the country is a ___.",
          "options": [
            "village",
            "town centre",
            "lift"
          ],
          "answer": "village"
        },
        {
          "type": "gaps",
          "title": "",
          "sentences": [
            {
              "text": "The bedrooms are ___. Go up the stairs!",
              "answer": "upstairs"
            },
            {
              "text": "The kitchen is ___, on the ground floor.",
              "answer": "downstairs"
            },
            {
              "text": "It's raining. Let's play ___ the house.",
              "answer": "inside"
            },
            {
              "text": "It's sunny! Let's play ___ in the garden.",
              "answer": "outside"
            },
            {
              "text": "I can see the street from the ___.",
              "answer": "balcony"
            },
            {
              "text": "There are lots of shops in the ___.",
              "answer": "town centre"
            }
          ],
          "bank": [
            "upstairs",
            "downstairs",
            "inside",
            "outside",
            "balcony",
            "town centre",
            "roof"
          ],
          "prompt": "Complete with the words in the box."
        },
        {
          "type": "match",
          "prompt": "Match each word to its meaning.",
          "pairs": [
            {
              "left": "lift",
              "right": "takes you to another floor"
            },
            {
              "left": "basement",
              "right": "below the ground floor"
            },
            {
              "left": "roof",
              "right": "the top of a house"
            },
            {
              "left": "stairs",
              "right": "you walk up and down them"
            }
          ]
        },
        {
          "type": "mcq",
          "prompt": "🐘 This is an ___.",
          "options": [
            "elephant",
            "giraffe",
            "hippo"
          ],
          "answer": "elephant"
        },
        {
          "type": "mcq",
          "prompt": "🦒 This is a ___.",
          "options": [
            "giraffe",
            "zebra",
            "camel"
          ],
          "answer": "giraffe"
        },
        {
          "type": "mcq",
          "prompt": "🐍 This is a ___.",
          "options": [
            "snake",
            "lizard",
            "crocodile"
          ],
          "answer": "snake"
        },
        {
          "type": "mcq",
          "prompt": "🐋 This is a ___.",
          "options": [
            "whale",
            "shark",
            "dolphin"
          ],
          "answer": "whale"
        },
        {
          "type": "mcq",
          "prompt": "🐊 This is a ___.",
          "options": [
            "crocodile",
            "snake",
            "lizard"
          ],
          "answer": "crocodile"
        },
        {
          "type": "match",
          "prompt": "Match the animals.",
          "pairs": [
            {
              "left": "🦁",
              "right": "lion"
            },
            {
              "left": "🐒",
              "right": "monkey"
            },
            {
              "left": "🦓",
              "right": "zebra"
            },
            {
              "left": "🐻",
              "right": "bear"
            },
            {
              "left": "🐧",
              "right": "penguin"
            }
          ]
        },
        {
          "type": "mcq",
          "prompt": "🐄 This is a ___.",
          "options": [
            "cow",
            "horse",
            "sheep"
          ],
          "answer": "cow"
        },
        {
          "type": "mcq",
          "prompt": "🐑 This is a ___.",
          "options": [
            "sheep",
            "goat",
            "cow"
          ],
          "answer": "sheep"
        },
        {
          "type": "mcq",
          "prompt": "🐇 This is a ___.",
          "options": [
            "rabbit",
            "mouse",
            "cat"
          ],
          "answer": "rabbit"
        },
        {
          "type": "mcq",
          "prompt": "A cow lives on a farm. It's a ___ animal.",
          "options": [
            "farm",
            "wild",
            "sea"
          ],
          "answer": "farm"
        },
        {
          "type": "mcq",
          "prompt": "A lion lives in Africa. It's a ___ animal.",
          "options": [
            "wild",
            "farm",
            "pet"
          ],
          "answer": "wild"
        },
        {
          "type": "mcq",
          "prompt": "My dog lives in my house. It's my ___.",
          "options": [
            "pet",
            "farm",
            "zoo"
          ],
          "answer": "pet"
        }
      ],
      "grammar": [
        {
          "type": "mcq",
          "prompt": "old → ___",
          "options": [
            "older",
            "oldest",
            "more old"
          ],
          "answer": "older"
        },
        {
          "type": "mcq",
          "prompt": "small → ___",
          "options": [
            "smaller",
            "smallest",
            "more small"
          ],
          "answer": "smaller"
        },
        {
          "type": "mcq",
          "prompt": "nice → ___",
          "options": [
            "nicer",
            "niceer",
            "more nice"
          ],
          "answer": "nicer"
        },
        {
          "type": "mcq",
          "prompt": "big → ___",
          "options": [
            "bigger",
            "biger",
            "more big"
          ],
          "answer": "bigger"
        },
        {
          "type": "mcq",
          "prompt": "new → ___",
          "options": [
            "newer",
            "newest",
            "more new"
          ],
          "answer": "newer"
        },
        {
          "type": "mcq",
          "prompt": "An elephant is ___ than a mouse.",
          "options": [
            "bigger",
            "smaller",
            "biggest"
          ],
          "answer": "bigger"
        },
        {
          "type": "mcq",
          "prompt": "My grandpa is ___ than my dad.",
          "options": [
            "older",
            "oldest",
            "newer"
          ],
          "answer": "older"
        },
        {
          "type": "mcq",
          "prompt": "A cat is ___ than a horse.",
          "options": [
            "smaller",
            "bigger",
            "smallest"
          ],
          "answer": "smaller"
        },
        {
          "type": "mcq",
          "prompt": "My phone is ___ than yours. I got it yesterday!",
          "options": [
            "newer",
            "older",
            "newest"
          ],
          "answer": "newer"
        },
        {
          "type": "mcq",
          "prompt": "Sunny days are ___ than rainy days.",
          "options": [
            "nicer",
            "nice",
            "nicest"
          ],
          "answer": "nicer"
        },
        {
          "type": "mcq",
          "prompt": "old → the ___",
          "options": [
            "oldest",
            "older",
            "most old"
          ],
          "answer": "oldest"
        },
        {
          "type": "mcq",
          "prompt": "young → the ___",
          "options": [
            "youngest",
            "younger",
            "most young"
          ],
          "answer": "youngest"
        },
        {
          "type": "mcq",
          "prompt": "short → the ___",
          "options": [
            "shortest",
            "shorter",
            "most short"
          ],
          "answer": "shortest"
        },
        {
          "type": "mcq",
          "prompt": "long → the ___",
          "options": [
            "longest",
            "longer",
            "most long"
          ],
          "answer": "longest"
        },
        {
          "type": "mcq",
          "prompt": "small → the ___",
          "options": [
            "smallest",
            "smaller",
            "most small"
          ],
          "answer": "smallest"
        },
        {
          "type": "mcq",
          "prompt": "big → the ___",
          "options": [
            "biggest",
            "bigest",
            "most big"
          ],
          "answer": "biggest"
        },
        {
          "type": "mcq",
          "prompt": "The blue whale is the ___ animal in the world.",
          "options": [
            "biggest",
            "bigger",
            "smallest"
          ],
          "answer": "biggest"
        },
        {
          "type": "mcq",
          "prompt": "The giraffe has got the ___ neck.",
          "options": [
            "longest",
            "longer",
            "shortest"
          ],
          "answer": "longest"
        },
        {
          "type": "mcq",
          "prompt": "The baby is the ___ in my family.",
          "options": [
            "youngest",
            "oldest",
            "younger"
          ],
          "answer": "youngest"
        },
        {
          "type": "mcq",
          "prompt": "Grandma is the ___ person in my family.",
          "options": [
            "oldest",
            "older",
            "youngest"
          ],
          "answer": "oldest"
        },
        {
          "type": "mcq",
          "prompt": "The mouse is the ___ animal here.",
          "options": [
            "smallest",
            "biggest",
            "smaller"
          ],
          "answer": "smallest"
        },
        {
          "type": "mcq",
          "prompt": "This is my bag. It's ___.",
          "options": [
            "mine",
            "yours",
            "hers"
          ],
          "answer": "mine"
        },
        {
          "type": "mcq",
          "prompt": "This is Tom's bike. It's ___.",
          "options": [
            "his",
            "hers",
            "mine"
          ],
          "answer": "his"
        },
        {
          "type": "mcq",
          "prompt": "This is Anna's dog. It's ___.",
          "options": [
            "hers",
            "his",
            "theirs"
          ],
          "answer": "hers"
        },
        {
          "type": "mcq",
          "prompt": "This is our house. It's ___.",
          "options": [
            "ours",
            "theirs",
            "yours"
          ],
          "answer": "ours"
        },
        {
          "type": "mcq",
          "prompt": "These are their books. They're ___.",
          "options": [
            "theirs",
            "ours",
            "his"
          ],
          "answer": "theirs"
        },
        {
          "type": "mcq",
          "prompt": "Is this your pencil? Yes, it's ___.",
          "options": [
            "mine",
            "yours",
            "his"
          ],
          "answer": "mine"
        },
        {
          "type": "mcq",
          "prompt": "Here is your coat. It's ___.",
          "options": [
            "yours",
            "mine",
            "ours"
          ],
          "answer": "yours"
        },
        {
          "type": "mcq",
          "prompt": "The clouds are ___ the house. ☁️🏠",
          "options": [
            "above",
            "below",
            "opposite"
          ],
          "answer": "above"
        },
        {
          "type": "mcq",
          "prompt": "The basement is ___ the kitchen.",
          "options": [
            "below",
            "above",
            "near"
          ],
          "answer": "below"
        },
        {
          "type": "mcq",
          "prompt": "My school is ___ my house. It's only two minutes!",
          "options": [
            "near",
            "below",
            "above"
          ],
          "answer": "near"
        },
        {
          "type": "mcq",
          "prompt": "The shop is ___ the park, on the other side of the street.",
          "options": [
            "opposite",
            "above",
            "below"
          ],
          "answer": "opposite"
        },
        {
          "type": "mcq",
          "prompt": "The fish are ___ the water. 🐟🌊",
          "options": [
            "below",
            "above",
            "opposite"
          ],
          "answer": "below"
        },
        {
          "type": "mcq",
          "prompt": "The bird is flying ___ the trees. 🐦🌳",
          "options": [
            "above",
            "below",
            "near"
          ],
          "answer": "above"
        },
        {
          "type": "gaps",
          "title": "",
          "sentences": [
            {
              "text": "This red pencil is ___. It's not yours!",
              "answer": "mine"
            },
            {
              "text": "That is Mia's coat. It's ___.",
              "answer": "hers"
            },
            {
              "text": "My brother is 10. I'm 8. He's ___ than me.",
              "answer": "older"
            },
            {
              "text": "The elephant is the ___ animal in the zoo.",
              "answer": "biggest"
            },
            {
              "text": "The café is ___ the school.",
              "answer": "opposite"
            }
          ],
          "bank": [
            "mine",
            "hers",
            "older",
            "biggest",
            "opposite",
            "his",
            "below"
          ],
          "prompt": "Complete with the words in the box."
        }
      ],
      "reading": [
        {
          "type": "reading",
          "prompt": "Read and answer.",
          "passage": "Hi! I'm Lucas. I live in a flat in the town centre. Our flat is on the third floor, so we take the lift. My grandparents live in a village. Their house is older than our flat, and it's got a big basement. Today it's cold and windy, so we're playing inside.",
          "questions": [
            {
              "q": "Where does Lucas live?",
              "options": [
                "In the town centre",
                "In a village",
                "In a basement"
              ],
              "answer": "In the town centre"
            },
            {
              "q": "Which floor is his flat on?",
              "options": [
                "The third floor",
                "The first floor",
                "The second floor"
              ],
              "answer": "The third floor"
            },
            {
              "q": "What's the weather like today?",
              "options": [
                "Cold and windy",
                "Hot and sunny",
                "Snowy"
              ],
              "answer": "Cold and windy"
            }
          ]
        },
        {
          "type": "reading",
          "prompt": "Read and answer.",
          "passage": "Welcome to the zoo! The elephant is the biggest animal here. The giraffe is the tallest and it has got the longest neck. The mouse is the smallest animal. The monkeys are near the lions, and the penguins are opposite the snakes.",
          "questions": [
            {
              "q": "Which is the biggest animal in the zoo?",
              "options": [
                "The elephant",
                "The giraffe",
                "The lion"
              ],
              "answer": "The elephant"
            },
            {
              "q": "Which animal is the smallest?",
              "options": [
                "The mouse",
                "The monkey",
                "The penguin"
              ],
              "answer": "The mouse"
            },
            {
              "q": "Where are the penguins?",
              "options": [
                "Opposite the snakes",
                "Near the lions",
                "Above the monkeys"
              ],
              "answer": "Opposite the snakes"
            }
          ]
        },
        {
          "type": "reading",
          "prompt": "Read and answer.",
          "passage": "My name is Sofia. I've got two brothers, Leo and Max. Leo is 12 and Max is 9. I'm 7, so I'm the youngest. Our house has got two floors. My bedroom is upstairs and it's smaller than Leo's. The bike in the garden is Max's. It's his. The ball is mine!",
          "questions": [
            {
              "q": "Who is the youngest?",
              "options": [
                "Sofia",
                "Max",
                "Leo"
              ],
              "answer": "Sofia"
            },
            {
              "q": "Whose bedroom is bigger?",
              "options": [
                "Leo's",
                "Sofia's",
                "Max's"
              ],
              "answer": "Leo's"
            },
            {
              "q": "Whose is the bike?",
              "options": [
                "It's Max's",
                "It's Sofia's",
                "It's Leo's"
              ],
              "answer": "It's Max's"
            }
          ]
        },
        {
          "type": "reading",
          "prompt": "Read and answer.",
          "passage": "Today the weather is very nice. It's sunny and warm, so we are outside in the garden. Yesterday it was cloudy and it was raining all day. Tomorrow it's snowing in the mountains! My dog is sleeping below the table and a bird is singing above the house.",
          "questions": [
            {
              "q": "What's the weather like today?",
              "options": [
                "Sunny and warm",
                "Cloudy and rainy",
                "Snowy"
              ],
              "answer": "Sunny and warm"
            },
            {
              "q": "Where is the dog?",
              "options": [
                "Below the table",
                "Above the house",
                "On the roof"
              ],
              "answer": "Below the table"
            },
            {
              "q": "Where is the bird?",
              "options": [
                "Above the house",
                "Below the table",
                "In the basement"
              ],
              "answer": "Above the house"
            }
          ]
        }
      ],
      "writing": [
        {
          "type": "order",
          "prompt": "Put the words in order.",
          "tokens": [
            "The",
            "elephant",
            "is",
            "bigger",
            "than",
            "the",
            "dog"
          ],
          "answer": "The elephant is bigger than the dog"
        },
        {
          "type": "order",
          "prompt": "Put the words in order.",
          "tokens": [
            "The",
            "whale",
            "is",
            "the",
            "biggest",
            "animal"
          ],
          "answer": "The whale is the biggest animal"
        },
        {
          "type": "order",
          "prompt": "Put the words in order.",
          "tokens": [
            "My",
            "grandpa",
            "is",
            "the",
            "oldest",
            "in",
            "my",
            "family"
          ],
          "answer": "My grandpa is the oldest in my family"
        },
        {
          "type": "order",
          "prompt": "Put the words in order.",
          "tokens": [
            "This",
            "book",
            "is",
            "mine"
          ],
          "answer": "This book is mine"
        },
        {
          "type": "order",
          "prompt": "Put the words in order.",
          "tokens": [
            "The",
            "park",
            "is",
            "opposite",
            "my",
            "house"
          ],
          "answer": "The park is opposite my house"
        },
        {
          "type": "order",
          "prompt": "Put the words in order.",
          "tokens": [
            "It",
            "is",
            "sunny",
            "and",
            "hot",
            "today"
          ],
          "answer": "It is sunny and hot today"
        },
        {
          "type": "order",
          "prompt": "Put the words in order.",
          "tokens": [
            "My",
            "bedroom",
            "is",
            "upstairs"
          ],
          "answer": "My bedroom is upstairs"
        },
        {
          "type": "order",
          "prompt": "Put the words in order.",
          "tokens": [
            "The",
            "snake",
            "is",
            "the",
            "longest",
            "animal",
            "here"
          ],
          "answer": "The snake is the longest animal here"
        },
        {
          "type": "gaps",
          "title": "",
          "sentences": [
            {
              "text": "A mouse is ___ than a cat.",
              "answer": "smaller"
            },
            {
              "text": "My baby sister is the ___ in my family.",
              "answer": "youngest"
            },
            {
              "text": "This is our car. It's ___.",
              "answer": "ours"
            },
            {
              "text": "The shop is ___ my house. I can walk there.",
              "answer": "near"
            },
            {
              "text": "Take an umbrella. It's ___.",
              "answer": "raining"
            }
          ],
          "bank": [
            "smaller",
            "youngest",
            "ours",
            "near",
            "raining",
            "oldest",
            "snowing"
          ],
          "prompt": "Complete with the words in the box."
        },
        {
          "type": "gaps",
          "title": "",
          "sentences": [
            {
              "text": "My bike is ___ than yours. I got it last week.",
              "answer": "newer"
            },
            {
              "text": "That is Ana and Pedro's house. It's ___.",
              "answer": "theirs"
            },
            {
              "text": "The basement is ___ the house.",
              "answer": "below"
            },
            {
              "text": "Tom is the ___ boy in the class.",
              "answer": "shortest"
            },
            {
              "text": "It's very ___. Hold your kite!",
              "answer": "windy"
            }
          ],
          "bank": [
            "newer",
            "theirs",
            "below",
            "shortest",
            "windy",
            "yours",
            "above"
          ],
          "prompt": "Complete with the words in the box."
        }
      ]
    }
  }
})(globalThis)
