// Auto-generated quiz dataset from diamond
export interface QuizOption {
  id: string;
  text: string;
  imageUrl?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  answer: string | string[];
  winCoins: number;
  options: QuizOption[];
  [key: string]: unknown;
}

export interface QuizItem {
  category: string;
  subCategory: string;
  quizId: string;
  quizName: string;
  img: string;
  fees: number;
  winamount?: number;
  questions: QuizQuestion[];
  [key: string]: unknown;
}

export const QUIZZES_DATA: QuizItem[] = [
  {
    "category": "math and logic",
    "subCategory": "arithmetic",
    "quizId": "math-arithmetic",
    "quizName": "Arithmetic Quiz",
    "img": "/images/categories/maths.png",
    "fees": 500,
    "questions": [
      {
        "id": "q1",
        "question": "What is the sum of the first five positive integers (1 + 2 + 3 + 4 + 5)?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "10"
          },
          {
            "id": "b",
            "text": "12"
          },
          {
            "id": "c",
            "text": "15"
          },
          {
            "id": "d",
            "text": "20"
          }
        ]
      },
      {
        "id": "q2",
        "question": "If 3 apples cost $2.10, how much does one apple cost?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "$0.60"
          },
          {
            "id": "b",
            "text": "$0.70"
          },
          {
            "id": "c",
            "text": "$0.80"
          },
          {
            "id": "d",
            "text": "$0.90"
          }
        ]
      },
      {
        "id": "q3",
        "question": "The product of two consecutive even numbers is 48. What are the two numbers?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "4 and 12"
          },
          {
            "id": "b",
            "text": "6 and 8"
          },
          {
            "id": "c",
            "text": "2 and 24"
          },
          {
            "id": "d",
            "text": "8 and 6"
          }
        ]
      },
      {
        "id": "q4",
        "question": "What is the least common multiple (LCM) of 6 and 8?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "12"
          },
          {
            "id": "b",
            "text": "18"
          },
          {
            "id": "c",
            "text": "24"
          },
          {
            "id": "d",
            "text": "36"
          }
        ]
      },
      {
        "id": "q5",
        "question": "If a rectangle has a length of 5 cm and a width of 4 cm, what is its perimeter (distance around the rectangle)?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "14 cm"
          },
          {
            "id": "b",
            "text": "18 cm"
          },
          {
            "id": "c",
            "text": "20 cm"
          },
          {
            "id": "d",
            "text": "24 cm"
          }
        ]
      },
      {
        "id": "q6",
        "question": "A train travels 150 kilometers in 3 hours. What is the train's average speed?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "30 km/h"
          },
          {
            "id": "b",
            "text": "40 km/h"
          },
          {
            "id": "c",
            "text": "50 km/h"
          },
          {
            "id": "d",
            "text": "60 km/h"
          }
        ]
      },
      {
        "id": "q7",
        "question": "If John has 12 cookies and shares them equally with 3 friends, how many cookies does each person receive?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "2 cookies"
          },
          {
            "id": "b",
            "text": "3 cookies"
          },
          {
            "id": "c",
            "text": "4 cookies"
          },
          {
            "id": "d",
            "text": "5 cookies"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What is the square root of 25?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "3"
          },
          {
            "id": "b",
            "text": "4"
          },
          {
            "id": "c",
            "text": "5"
          },
          {
            "id": "d",
            "text": "6"
          }
        ]
      },
      {
        "id": "q9",
        "question": "The ratio of apples to oranges is 3:2. If there are 20 fruits, how many apples are there?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "6"
          },
          {
            "id": "b",
            "text": "8"
          },
          {
            "id": "c",
            "text": "10"
          },
          {
            "id": "d",
            "text": "12"
          }
        ]
      },
      {
        "id": "q10",
        "question": "A recipe calls for 1/3 cup of sugar. If you only have a measuring cup with markings for 1/4 cup and 1/2 cup, how much sugar should you use?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "1/4 cup"
          },
          {
            "id": "b",
            "text": "3/8 cup"
          },
          {
            "id": "c",
            "text": "1/2 cup"
          },
          {
            "id": "d",
            "text": "3/4 cup"
          }
        ]
      }
    ]
  },
  {
    "category": "math and logic",
    "subCategory": "puzzles",
    "quizId": "math-puzzles",
    "quizName": "Logic Puzzles",
    "img": "/images/categories/maths.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Three boxes (red, blue, green) each contain a ball (red, blue, green). No box has a matching color ball. What's the minimum number of boxes to open to determine each ball's color?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "1"
          },
          {
            "id": "b",
            "text": "2"
          },
          {
            "id": "c",
            "text": "3"
          },
          {
            "id": "d",
            "text": "4"
          }
        ]
      },
      {
        "id": "q2",
        "question": "You have a wolf, goat, and cabbage across a river. Take one item per trip. You can't leave the wolf with the goat or the goat with the cabbage. How do you get everything across safely?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Goat, then wolf, then goat, cabbage, goat."
          },
          {
            "id": "b",
            "text": "Wolf, then cabbage, wolf, goat, wolf."
          },
          {
            "id": "c",
            "text": "Goat, cabbage, wolf, goat, wolf."
          },
          {
            "id": "d",
            "text": "There is no solution."
          }
        ]
      },
      {
        "id": "q3",
        "question": "A man has 12 identical coins, but one is counterfeit and weighs less. Using a balance scale twice, how can he identify the counterfeit coin?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Divide into 2 groups of 6, weigh them. If equal, counterfeit is in unweighed group. Weigh that group in 3s, then 2s to find the counterfeit."
          },
          {
            "id": "b",
            "text": "Divide into 3 groups of 4, weigh 2 groups. If equal, counterfeit is in the 3rd group. Weigh that group in 2s, then compare to a good coin."
          },
          {
            "id": "c",
            "text": "Divide into 4 groups of 3, weigh 3 groups. If equal, counterfeit is in the unweighed group. Weigh them individually."
          },
          {
            "id": "d",
            "text": "There is no solution."
          }
        ]
      },
      {
        "id": "q4",
        "question": "Five houses (red, green, blue, yellow, purple) have the following clues: * Green is not next to blue. * Red is not next to green or blue. * Yellow is not next to blue. What is the order of the houses from left to right?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "RGBYP"
          },
          {
            "id": "b",
            "text": "GRBYP"
          },
          {
            "id": "c",
            "text": "YRGBP"
          },
          {
            "id": "d",
            "text": "YBGRP"
          }
        ]
      },
      {
        "id": "q5",
        "question": "There are 100 prisoners in 100 cells. Each night, a light is turned on or off in each cell. Prisoners can't see their own light but can see the lights in other cells. They can communicate by leaving messages encoded in the light patterns. After a finite number of nights, all prisoners must know whether the light is on or off in their cell. What's the minimum number of nights needed?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "1"
          },
          {
            "id": "b",
            "text": "2"
          },
          {
            "id": "c",
            "text": "3"
          },
          {
            "id": "d",
            "text": "4"
          }
        ]
      },
      {
        "id": "q6",
        "question": "You have 12 red, 7 white, and 3 blue marbles in a bag. You draw 3 marbles without replacement. What is the probability of drawing 2 red and 1 white marble?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "7/120"
          },
          {
            "id": "b",
            "text": "21/120"
          },
          {
            "id": "c",
            "text": "35/120"
          },
          {
            "id": "d",
            "text": "49/120"
          }
        ]
      },
      {
        "id": "q7",
        "question": "What is the next number in the sequence: 2, 4, 8, 16?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "20"
          },
          {
            "id": "b",
            "text": "24"
          },
          {
            "id": "c",
            "text": "32"
          },
          {
            "id": "d",
            "text": "64"
          }
        ]
      },
      {
        "id": "q8",
        "question": "A farmer needs to transport a fox, a goose, and a bag of grain across a river using a small boat that can only hold the farmer and one other item. The fox will eat the goose, and the goose will eat the grain if left alone with them. How can the farmer get everything across the river safely?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Take the goose across first. Then, come back alone and take the fox across. Leave the fox on the other side and take the goose back to the starting side. Finally, take the grain across."
          },
          {
            "id": "b",
            "text": "Take the fox across first. Then, come back alone and take the grain across. Leave the grain on the other side and take the goose across. Finally, bring the fox back."
          },
          {
            "id": "c",
            "text": "Take the grain across first. Then, come back alone and take the goose across. Leave the goose on the other side and take the fox across. Finally, bring the goose back."
          },
          {
            "id": "d",
            "text": "There is no solution."
          }
        ]
      },
      {
        "id": "q9",
        "question": "You are given a 4x4 grid with some cells black and some white. You can perform the following operation: choose any 2x2 subgrid and flip the color of all four cells in that subgrid (from black to white or vice versa). What is the minimum number of operations needed to turn the entire grid white, regardless of the initial configuration?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "1"
          },
          {
            "id": "b",
            "text": "2"
          },
          {
            "id": "c",
            "text": "3"
          },
          {
            "id": "d",
            "text": "4"
          }
        ]
      },
      {
        "id": "q10",
        "question": "There are 25 dots arranged in a 5x5 grid. You can draw non-intersecting horizontal or vertical lines between any two dots. What is the maximum number of regions (including the individual dots) that can be created by drawing lines?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "26"
          },
          {
            "id": "b",
            "text": "30"
          },
          {
            "id": "c",
            "text": "36"
          },
          {
            "id": "d",
            "text": "40"
          }
        ]
      }
    ]
  },
  {
    "category": "technology",
    "subCategory": "artificial intelligence",
    "quizId": "tech-artificial-intelligence",
    "quizName": "Artificial Intelligence",
    "img": "/images/categories/technolgy.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "What is the process of converting text into numerical representations suitable for machine learning models?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Part-of-speech (POS) tagging"
          },
          {
            "id": "b",
            "text": "Natural Language Inference (NLI)"
          },
          {
            "id": "c",
            "text": "Word embedding"
          },
          {
            "id": "d",
            "text": "Named Entity Recognition (NER)"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What is the task of estimating the 3D pose of an object in an image or video?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Image segmentation"
          },
          {
            "id": "b",
            "text": "Object detection"
          },
          {
            "id": "c",
            "text": "Image classification"
          },
          {
            "id": "d",
            "text": "Pose estimation"
          }
        ]
      },
      {
        "id": "q3",
        "question": "What type of robot arm commonly uses a series of linked joints for movement?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mobile manipulator"
          },
          {
            "id": "b",
            "text": "Cartesian robot"
          },
          {
            "id": "c",
            "text": "Scara robot"
          },
          {
            "id": "d",
            "text": "Articulated robot"
          }
        ]
      },
      {
        "id": "q4",
        "question": "What type of deep learning architecture is particularly well-suited for processing sequential data?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Convolutional Neural Networks (CNNs)"
          },
          {
            "id": "b",
            "text": "Recurrent Neural Networks (RNNs)"
          },
          {
            "id": "c",
            "text": "Generative Adversarial Networks (GANs)"
          },
          {
            "id": "d",
            "text": "Transformer Networks"
          }
        ]
      },
      {
        "id": "q5",
        "question": "What principle emphasizes the need for AI systems to be accountable to humans?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Transparency"
          },
          {
            "id": "b",
            "text": "Fairness"
          },
          {
            "id": "c",
            "text": "Explainability"
          },
          {
            "id": "d",
            "text": "Accountability"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which of the following techniques can be used to explain the predictions made by an AI model?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Feature importance analysis"
          },
          {
            "id": "b",
            "text": "Counterfactual explanations"
          },
          {
            "id": "c",
            "text": "LIME (Local Interpretable Model-Agnostic Explanations)"
          },
          {
            "id": "d",
            "text": "All of the above"
          }
        ]
      },
      {
        "id": "q7",
        "question": "What is the difference between exploration and exploitation in reinforcement learning?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Exploration focuses on trying new actions, while exploitation focuses on maximizing the current reward."
          },
          {
            "id": "b",
            "text": "Exploration tries to find the optimal policy, while exploitation uses the current best policy."
          },
          {
            "id": "c",
            "text": "Exploration is about learning the environment, while exploitation is about using the learned knowledge."
          },
          {
            "id": "d",
            "text": "All of the above"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What is the term used to describe the hypothetical scenario where artificial intelligence surpasses human intelligence?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Singularity"
          },
          {
            "id": "b",
            "text": "Technological singularity"
          },
          {
            "id": "c",
            "text": "Superintelligence"
          },
          {
            "id": "d",
            "text": "AI takeover"
          }
        ]
      },
      {
        "id": "q9",
        "question": "What is an example of how AI is being used to address global challenges?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Developing climate change models"
          },
          {
            "id": "b",
            "text": "Improving healthcare diagnostics"
          },
          {
            "id": "c",
            "text": "Personalizing education"
          },
          {
            "id": "d",
            "text": "All of the above"
          }
        ]
      },
      {
        "id": "q10",
        "question": "In which year did Alan Turing publish his influential paper 'Computing Machinery and Intelligence'?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "1936"
          },
          {
            "id": "b",
            "text": "1950"
          },
          {
            "id": "c",
            "text": "1968"
          },
          {
            "id": "d",
            "text": "1987"
          }
        ]
      }
    ]
  },
  {
    "category": "nature and environment",
    "subCategory": "animals",
    "quizId": "nature-animals",
    "quizName": "Animals Quiz",
    "img": "/images/categories/environment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "What is the largest living land animal?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Elephant"
          },
          {
            "id": "b",
            "text": "Whale"
          },
          {
            "id": "c",
            "text": "Rhinoceros"
          },
          {
            "id": "d",
            "text": "Giraffe"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What animal is known for its ability to change color?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Chameleon"
          },
          {
            "id": "b",
            "text": "Zebra"
          },
          {
            "id": "c",
            "text": "Octopus"
          },
          {
            "id": "d",
            "text": "Gecko"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which is the fastest animal on land?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Cheetah"
          },
          {
            "id": "b",
            "text": "Horse"
          },
          {
            "id": "c",
            "text": "Lion"
          },
          {
            "id": "d",
            "text": "Gazelle"
          }
        ]
      },
      {
        "id": "q4",
        "question": "What is the largest bird by wingspan?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ostrich"
          },
          {
            "id": "b",
            "text": "Emu"
          },
          {
            "id": "c",
            "text": "Golden Eagle"
          },
          {
            "id": "d",
            "text": "Wandering Albatross"
          }
        ]
      },
      {
        "id": "q5",
        "question": "What is the national animal of India?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Elephant"
          },
          {
            "id": "b",
            "text": "Tiger"
          },
          {
            "id": "c",
            "text": "Lion"
          },
          {
            "id": "d",
            "text": "Leopard"
          }
        ]
      },
      {
        "id": "q6",
        "question": "What marine mammal is known for its intelligence and playful nature?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Dolphin"
          },
          {
            "id": "b",
            "text": "Whale"
          },
          {
            "id": "c",
            "text": "Seal"
          },
          {
            "id": "d",
            "text": "Sea lion"
          }
        ]
      },
      {
        "id": "q7",
        "question": "What animal is known as the king of the jungle?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Lion"
          },
          {
            "id": "b",
            "text": "Tiger"
          },
          {
            "id": "c",
            "text": "Leopard"
          },
          {
            "id": "d",
            "text": "Cheetah"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What type of snake is known for its constricting method of killing prey?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Rattlesnake"
          },
          {
            "id": "b",
            "text": "Cobra"
          },
          {
            "id": "c",
            "text": "Boa constrictor"
          },
          {
            "id": "d",
            "text": "Viper"
          }
        ]
      },
      {
        "id": "q9",
        "question": "What nocturnal animal is known for its echolocation abilities?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bat"
          },
          {
            "id": "b",
            "text": "Owl"
          },
          {
            "id": "c",
            "text": "Fox"
          },
          {
            "id": "d",
            "text": "Hedgehog"
          }
        ]
      },
      {
        "id": "q10",
        "question": "What is the fastest swimmer in the animal kingdom?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Dolphin"
          },
          {
            "id": "b",
            "text": "Shark"
          },
          {
            "id": "c",
            "text": "Sailfish"
          },
          {
            "id": "d",
            "text": "Tuna"
          }
        ]
      }
    ]
  },
  {
    "category": "nature and environment",
    "subCategory": "plants",
    "quizId": "nature-plants",
    "quizName": "Plants Quiz",
    "img": "/images/categories/environment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "What part of a plant absorbs sunlight for photosynthesis?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Roots"
          },
          {
            "id": "b",
            "text": "Stem"
          },
          {
            "id": "c",
            "text": "Leaves"
          },
          {
            "id": "d",
            "text": "Flowers"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What is the process by which plants take in water and nutrients from the soil?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Absorption"
          },
          {
            "id": "b",
            "text": "Transpiration"
          },
          {
            "id": "c",
            "text": "Photosynthesis"
          },
          {
            "id": "d",
            "text": "Respiration"
          }
        ]
      },
      {
        "id": "q3",
        "question": "What type of plant reproduces using spores instead of seeds?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ferns"
          },
          {
            "id": "b",
            "text": "Flowers"
          },
          {
            "id": "c",
            "text": "Conifers"
          },
          {
            "id": "d",
            "text": "Grasses"
          }
        ]
      },
      {
        "id": "q4",
        "question": "What is the waxy coating on some leaves called and what is its function?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Cuticle - protects against water loss"
          },
          {
            "id": "b",
            "text": "Chlorophyll - captures sunlight"
          },
          {
            "id": "c",
            "text": "Cellulose - provides support"
          },
          {
            "id": "d",
            "text": "Stoma - regulates gas exchange"
          }
        ]
      },
      {
        "id": "q5",
        "question": "What structure houses the reproductive organs of a plant?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Leaf"
          },
          {
            "id": "b",
            "text": "Stem"
          },
          {
            "id": "c",
            "text": "Root"
          },
          {
            "id": "d",
            "text": "Flower"
          }
        ]
      },
      {
        "id": "q6",
        "question": "What is the difference between deciduous and evergreen trees?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Deciduous lose leaves in fall, evergreen keep leaves year-round"
          },
          {
            "id": "b",
            "text": "Deciduous have broad leaves, evergreen have needles"
          },
          {
            "id": "c",
            "text": "Deciduous grow faster, evergreen grow slower"
          },
          {
            "id": "d",
            "text": "Deciduous prefer sunlight, evergreen prefer shade"
          }
        ]
      },
      {
        "id": "q7",
        "question": "What is the process by which plants lose water vapor through their leaves?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Photosynthesis"
          },
          {
            "id": "b",
            "text": "Transpiration"
          },
          {
            "id": "c",
            "text": "Respiration"
          },
          {
            "id": "d",
            "text": "Absorption"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What type of plant climbs and attaches itself to other plants or structures for support?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Tree"
          },
          {
            "id": "b",
            "text": "Shrub"
          },
          {
            "id": "c",
            "text": "Herb"
          },
          {
            "id": "d",
            "text": "Vine"
          }
        ]
      },
      {
        "id": "q9",
        "question": "What are the tiny openings on the underside of leaves called and what is their function?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Stomata - regulate gas exchange"
          },
          {
            "id": "b",
            "text": "Cuticle - protects against water loss"
          },
          {
            "id": "c",
            "text": "Chlorophyll - captures sunlight"
          },
          {
            "id": "d",
            "text": "Roots - absorb water and nutrients"
          }
        ]
      },
      {
        "id": "q10",
        "question": "What is the fleshy part of a plant that stores food and water?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Leaf"
          },
          {
            "id": "b",
            "text": "Stem"
          },
          {
            "id": "c",
            "text": "Root"
          },
          {
            "id": "d",
            "text": "Tuber"
          }
        ]
      }
    ]
  },
  {
    "category": "nature and environment",
    "subCategory": "ecology",
    "quizId": "nature-ecology",
    "quizName": "Ecology Quiz",
    "img": "/images/categories/environment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "What is the study of the relationships between living organisms and their environment, including how they interact with each other and with their non-living environment?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Biology"
          },
          {
            "id": "b",
            "text": "Ecology"
          },
          {
            "id": "c",
            "text": "Chemistry"
          },
          {
            "id": "d",
            "text": "Physics"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What are the different levels of organization in ecology, from smallest to largest?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Organism, population, community, ecosystem, biosphere"
          },
          {
            "id": "b",
            "text": "Biosphere, ecosystem, community, population, organism"
          },
          {
            "id": "c",
            "text": "Atom, molecule, cell, tissue, organ, organism, population, community, ecosystem, biosphere"
          },
          {
            "id": "d",
            "text": "None of the above"
          }
        ]
      },
      {
        "id": "q3",
        "question": "What is a group of the same species living in a particular area at a given time?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Community"
          },
          {
            "id": "b",
            "text": "Ecosystem"
          },
          {
            "id": "c",
            "text": "Habitat"
          },
          {
            "id": "d",
            "text": "Population"
          }
        ]
      },
      {
        "id": "q4",
        "question": "What is a group of interacting populations living together in a defined area, along with the nonliving components of their environment?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Habitat"
          },
          {
            "id": "b",
            "text": "Niche"
          },
          {
            "id": "c",
            "text": "Population"
          },
          {
            "id": "d",
            "text": "Community"
          }
        ]
      },
      {
        "id": "q5",
        "question": "What is a broader term that refers to all the living things (biotic) and nonliving things (abiotic) interacting in a particular area, including the physical environment?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Habitat"
          },
          {
            "id": "b",
            "text": "Niche"
          },
          {
            "id": "c",
            "text": "Community"
          },
          {
            "id": "d",
            "text": "Ecosystem"
          }
        ]
      },
      {
        "id": "q6",
        "question": "What is the largest and all-encompassing ecological unit, consisting of all the ecosystems on Earth and the atmosphere above them?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Biosphere"
          },
          {
            "id": "b",
            "text": "Ecosystem"
          },
          {
            "id": "c",
            "text": "Community"
          },
          {
            "id": "d",
            "text": "Population"
          }
        ]
      },
      {
        "id": "q7",
        "question": "What is the role of a decomposer in an ecosystem?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "To break down dead organisms and return nutrients to the soil"
          },
          {
            "id": "b",
            "text": "To produce energy through photosynthesis"
          },
          {
            "id": "c",
            "text": "To eat other organisms and transfer energy"
          },
          {
            "id": "d",
            "text": "To provide shelter and habitat for other organisms"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What is the flow of energy through an ecosystem?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "From decomposers to producers to consumers"
          },
          {
            "id": "b",
            "text": "From consumers to producers to decomposers"
          },
          {
            "id": "c",
            "text": "From producers to consumers to decomposers"
          },
          {
            "id": "d",
            "text": "None of the above"
          }
        ]
      },
      {
        "id": "q9",
        "question": "What is the cycling of nutrients, like nitrogen and phosphorus, within an ecosystem?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Biogeochemical cycle"
          },
          {
            "id": "b",
            "text": "Energy flow"
          },
          {
            "id": "c",
            "text": "Food chain"
          },
          {
            "id": "d",
            "text": "Food web"
          }
        ]
      },
      {
        "id": "q10",
        "question": "What are some of the human activities that can disrupt the balance of ecosystems?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Habitat destruction, pollution, climate change, invasive species"
          },
          {
            "id": "b",
            "text": "All of the above"
          },
          {
            "id": "c",
            "text": "None of the above"
          },
          {
            "id": "d",
            "text": "Only habitat destruction"
          }
        ]
      }
    ]
  },
  {
    "category": "nature and environment",
    "subCategory": "climate change",
    "quizId": "nature-climate-change",
    "quizName": "Climate Change Quiz",
    "img": "/images/categories/environment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "What is the long-term alteration of temperature and typical weather patterns in a place?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Climate change"
          },
          {
            "id": "b",
            "text": "Weather"
          },
          {
            "id": "c",
            "text": "Global warming"
          },
          {
            "id": "d",
            "text": "Greenhouse effect"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What is the gradual increase in average global temperature primarily caused by human activities?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Climate change"
          },
          {
            "id": "b",
            "text": "Weather"
          },
          {
            "id": "c",
            "text": "Global warming"
          },
          {
            "id": "d",
            "text": "Greenhouse effect"
          }
        ]
      },
      {
        "id": "q3",
        "question": "What are gases in the atmosphere that absorb and re-emit heat, warming the planet?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Climate change"
          },
          {
            "id": "b",
            "text": "Weather"
          },
          {
            "id": "c",
            "text": "Global warming"
          },
          {
            "id": "d",
            "text": "Greenhouse gases"
          }
        ]
      },
      {
        "id": "q4",
        "question": "What human activities are the main contributors to greenhouse gas emissions?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Deforestation, burning fossil fuels, industrial processes"
          },
          {
            "id": "b",
            "text": "Volcanic eruptions, natural disasters, solar activity"
          },
          {
            "id": "c",
            "text": "Use of pesticides, water pollution, littering"
          },
          {
            "id": "d",
            "text": "Overfishing, habitat destruction, poaching"
          }
        ]
      },
      {
        "id": "q5",
        "question": "What are some potential consequences of climate change?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Rising sea levels, more extreme weather events, changes in precipitation patterns"
          },
          {
            "id": "b",
            "text": "Depletion of the ozone layer, acidification of the oceans, loss of biodiversity"
          },
          {
            "id": "c",
            "text": "All of the above"
          },
          {
            "id": "d",
            "text": "None of the above"
          }
        ]
      },
      {
        "id": "q6",
        "question": "What international agreement aims to reduce greenhouse gas emissions and mitigate climate change?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Paris Agreement"
          },
          {
            "id": "b",
            "text": "Kyoto Protocol"
          },
          {
            "id": "c",
            "text": "Montreal Protocol"
          },
          {
            "id": "d",
            "text": "Ramsar Convention"
          }
        ]
      },
      {
        "id": "q7",
        "question": "What are some ways individuals can help reduce their carbon footprint and combat climate change?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Conserve energy, reduce waste, use sustainable transportation"
          },
          {
            "id": "b",
            "text": "Plant trees, support renewable energy sources, advocate for climate action"
          },
          {
            "id": "c",
            "text": "Both A and B"
          },
          {
            "id": "d",
            "text": "Neither A nor B"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What scientific evidence supports the fact that climate change is real and human-caused?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Rising global temperatures, melting glaciers and ice sheets"
          },
          {
            "id": "b",
            "text": "Changes in sea levels, increasing frequency and intensity of extreme weather events"
          },
          {
            "id": "c",
            "text": "Rising sea level due to thermal expansion of ocean water, changes in plant and animal life cycles"
          },
          {
            "id": "d",
            "text": "All of the above"
          }
        ]
      },
      {
        "id": "q9",
        "question": "What is the difference between weather and climate?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Weather refers to short-term atmospheric conditions, while climate refers to long-term patterns"
          },
          {
            "id": "b",
            "text": "Weather is measured in hours or days, while climate is measured in decades or centuries"
          },
          {
            "id": "c",
            "text": "Weather affects local areas, while climate affects global patterns"
          },
          {
            "id": "d",
            "text": "All of the above"
          }
        ]
      },
      {
        "id": "q10",
        "question": "What are some resources where I can learn more about climate change?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "NASA (.gov), National Geographic, Intergovernmental Panel on Climate Change (IPCC)"
          },
          {
            "id": "b",
            "text": "Environmental Protection Agency (EPA), The Climate Reality Project, documentaries on climate change"
          },
          {
            "id": "c",
            "text": "Both A and B"
          },
          {
            "id": "d",
            "text": "None of the above"
          }
        ]
      }
    ]
  },
  {
    "category": "nature and environment",
    "subCategory": "national parks",
    "quizId": "nature-national-parks",
    "quizName": "National Parks Quiz",
    "img": "/images/categories/environment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Established in 1936, Hailey National Park in Himachal Pradesh was India's first national park. Today, it is better known as:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Corbet National Park"
          },
          {
            "id": "b",
            "text": "Periyar Wildlife Sanctuary"
          },
          {
            "id": "c",
            "text": "Valley of Flowers National Park"
          },
          {
            "id": "d",
            "text": "Great Himalayan National Park"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Located primarily in Rajasthan, Keoladeo Ghana National Park, formerly known as Bharatpur Bird Sanctuary, covers about ___ square kilometers. Choose the closest value.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "10"
          },
          {
            "id": "b",
            "text": "28"
          },
          {
            "id": "c",
            "text": "40"
          },
          {
            "id": "d",
            "text": "55"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Recognized as both a World Heritage Site and a biosphere reserve, Kaziranga National Park in Assam boasts the highest density of:",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Asiatic elephants"
          },
          {
            "id": "b",
            "text": "Greater one-horned rhinoceroses"
          },
          {
            "id": "c",
            "text": "Royal Bengal Tigers"
          },
          {
            "id": "d",
            "text": "Sloth bears"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Spread across 1,171 sq km, Nagarhole National Park is part of the larger Nilgiri Biosphere Reserve along with Bandipur National Park, Mudumalai National Park, and Wayanad Wildlife Sanctuary. In which state is Nagarhole National Park situated?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Andhra Pradesh"
          },
          {
            "id": "b",
            "text": "Madhya Pradesh"
          },
          {
            "id": "c",
            "text": "Karnataka"
          },
          {
            "id": "d",
            "text": "Uttarakhand"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Recognized as UNESCO World Heritage Sites, Khangchendzonga National Park and Nanda Devi National Park are located in:",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Arunachal Pradesh"
          },
          {
            "id": "b",
            "text": "Sikkim"
          },
          {
            "id": "c",
            "text": "Uttaranchal"
          },
          {
            "id": "d",
            "text": "West Bengal"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Created in 1978, Manas National Park shares its border with Bhutan and serves as a Project Tiger reserve. This national park is located in:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Meghalaya"
          },
          {
            "id": "b",
            "text": "Manipur"
          },
          {
            "id": "c",
            "text": "Assam"
          },
          {
            "id": "d",
            "text": "Tripura"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Encompassing an area of 1,552 sq km, Sundarbans National Park lies mostly in West Bengal but extends up to Bangladesh. Known for:",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Rare saline mangrove forests"
          },
          {
            "id": "b",
            "text": "Endemic bird species"
          },
          {
            "id": "c",
            "text": "Unique Royal Bengal Tigers adapted to living in mangroves"
          },
          {
            "id": "d",
            "text": "Exotic marine life"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Declared a national park in 1983, Jim Corbett National Park spans over 520 sq km and protects:",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Asiatic lions"
          },
          {
            "id": "b",
            "text": "Eastern swamp deer"
          },
          {
            "id": "c",
            "text": "Leopards"
          },
          {
            "id": "d",
            "text": "African wild dogs"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Spanning 940 sq km, Gir National Park in Gujarat hosts:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "One-horned rhinoceroses"
          },
          {
            "id": "b",
            "text": "Indian leopards"
          },
          {
            "id": "c",
            "text": "Asiatic cheetahs"
          },
          {
            "id": "d",
            "text": "Asiatic lions"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Bandhavgarh National Park, established in 1968, encompasses an area of 105 sq km and contains significant populations of:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Black bucks"
          },
          {
            "id": "b",
            "text": "Indian wolves"
          },
          {
            "id": "c",
            "text": "Sloth bears"
          },
          {
            "id": "d",
            "text": "White tigers"
          }
        ]
      }
    ]
  },
  {
    "category": "english",
    "subCategory": "grammar",
    "quizId": "english-grammar",
    "quizName": "English Grammar Quiz",
    "img": "/images/categories/english.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Identify the verb tense in the following sentence: 'She sings beautifully.'",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Past simple"
          },
          {
            "id": "b",
            "text": "Present continuous"
          },
          {
            "id": "c",
            "text": "Present perfect"
          },
          {
            "id": "d",
            "text": "Present simple"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Select the appropriate preposition for the blank: He sat ____ the chair waiting for her arrival.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Underneath"
          },
          {
            "id": "b",
            "text": "On"
          },
          {
            "id": "c",
            "text": "Next to"
          },
          {
            "id": "d",
            "text": "Over"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Pick the correctly punctuated version:\n\n(A) Neither john nor mary had complete their home work.\n(B) Neither John nor Mary had completed their homework.\n(C) Neather John nor Mary had completed their homework.\n",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Option A"
          },
          {
            "id": "b",
            "text": "Option B"
          },
          {
            "id": "c",
            "text": "Option C"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Determine whether the underlined word requires capitalization in this heading: 'the history of Ancient Greece'",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Yes, upper case"
          },
          {
            "id": "b",
            "text": "No, lower case"
          },
          {
            "id": "c",
            "text": "Yes, mixed case"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Insert the missing article where necessary: \\ dog ran away yesterday.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "A"
          },
          {
            "id": "b",
            "text": "An"
          },
          {
            "id": "c",
            "text": "The"
          },
          {
            "id": "d",
            "text": "No article needed"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Circle the correctly hyphenated phrase: (A) High blood pressure (B) high-blood pressure (C) high blood-pressure",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Option A"
          },
          {
            "id": "b",
            "text": "Option B"
          },
          {
            "id": "c",
            "text": "Option C"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Find the plural noun form: Child (Children) vs. Woman (Women). Which pair uses different forms for regular plurals?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Child - Children"
          },
          {
            "id": "b",
            "text": "Woman - Women"
          },
          {
            "id": "c",
            "text": "Child - Kids"
          },
          {
            "id": "d",
            "text": "Computer - Computers"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Fix the run-on sentence: 'I love playing soccer after school I always feel energized.'",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "I love playing soccer after school. I always feel energized."
          },
          {
            "id": "b",
            "text": "I love playing soccer after school; I always feel energized."
          },
          {
            "id": "c",
            "text": "Playing soccer after school, I always feel energized."
          },
          {
            "id": "d",
            "text": "I love playing soccer because I always feel energized afterwards."
          }
        ]
      },
      {
        "id": "q9",
        "question": "Replace the pronoun with the proper subject pronoun: Me and Jamie went swimming.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "He and I went swimming."
          },
          {
            "id": "b",
            "text": "I and Jamie went swimming."
          },
          {
            "id": "c",
            "text": "Jamie and I went swimming."
          },
          {
            "id": "d",
            "text": "Him and Jamie went swimming."
          }
        ]
      },
      {
        "id": "q10",
        "question": "Put the verbs in the past participle form: Eat (Eaten), Go (Gone), Swim (Swam), Write (Written).",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Eat: Et, Go: Gon, Swim: Swem, Write: Writen"
          },
          {
            "id": "b",
            "text": "Eat: Eeten, Go: Gonen, Swim: Swamen, Write: Writtened"
          },
          {
            "id": "c",
            "text": "Eat: Eaten, Go: Gone, Swim: Swam, Write: Written"
          },
          {
            "id": "d",
            "text": "Eat: At, Go: En, Swim: Um, Write: Wrot"
          }
        ]
      }
    ]
  },
  {
    "category": "english",
    "subCategory": "vocabulary",
    "quizId": "english-vocabulary",
    "quizName": "English Vocabulary Quiz",
    "img": "/images/categories/english.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Fill in the blank with the best fitting definition: 'Her exuberant personality made everyone around her feel joyful and full of energy.' Exuberant most closely means:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Angry"
          },
          {
            "id": "b",
            "text": "Depressed"
          },
          {
            "id": "c",
            "text": "Cheerful"
          },
          {
            "id": "d",
            "text": "Quiet"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Select the most suitable paraphrase from the choices: 'His meticulous attention to detail ensured the success of the project.' Meticulous can be restated as:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Negligent"
          },
          {
            "id": "b",
            "text": "Careless"
          },
          {
            "id": "c",
            "text": "Thorough"
          },
          {
            "id": "d",
            "text": "Disorganized"
          }
        ]
      },
      {
        "id": "q3",
        "question": "'Despite being nervous, she managed to maintain her composure during the presentation.' Composure refers to:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Panic"
          },
          {
            "id": "b",
            "text": "Confusion"
          },
          {
            "id": "c",
            "text": "Calmness"
          },
          {
            "id": "d",
            "text": "Angst"
          }
        ]
      },
      {
        "id": "q4",
        "question": "From the list, pick the closest match for the bolded word in meaning: ‘We must conserve water as drought conditions prevail.’ Conserve implies:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Use excessively"
          },
          {
            "id": "b",
            "text": "Store carefully"
          },
          {
            "id": "c",
            "text": "Waste intentionally"
          },
          {
            "id": "d",
            "text": "Save efficiently"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Complete the analogy using the word from the quote: Persistence : Success = Time + ? Effort",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Skill"
          },
          {
            "id": "b",
            "text": "Luck"
          },
          {
            "id": "c",
            "text": "Money"
          },
          {
            "id": "d",
            "text": "Hard Work"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Choose the most accurate opposite from the given alternatives: Agile – Clumsy",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Strict"
          },
          {
            "id": "b",
            "text": "Clumsy"
          },
          {
            "id": "c",
            "text": "Stubborn"
          },
          {
            "id": "d",
            "text": "Quick"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Decipher the meaning from the quotation: 'They reside in harmony with nature.' Harmony suggests:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Warfare"
          },
          {
            "id": "b",
            "text": "Destruction"
          },
          {
            "id": "c",
            "text": "Peaceful coexistence"
          },
          {
            "id": "d",
            "text": "Ignorance"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Define the concept suggested in the quote: 'His insight allowed him to find innovative solutions.' Insight hints towards:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Shortsightedness"
          },
          {
            "id": "b",
            "text": "Stupidity"
          },
          {
            "id": "c",
            "text": "Intelligence"
          },
          {
            "id": "d",
            "text": "Prejudice"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Match the word to its positive equivalent: Resign (Resignation) – Quit (?) – Surrender (Surrender)",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Accept"
          },
          {
            "id": "b",
            "text": "Retain"
          },
          {
            "id": "c",
            "text": "Join"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Derive the meaning from the sentence: 'She pursued her goals relentlessly until achieving them.' Relentlessly conveys:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "With little enthusiasm"
          },
          {
            "id": "b",
            "text": "Occasionally"
          },
          {
            "id": "c",
            "text": "Without stopping"
          },
          {
            "id": "d",
            "text": "Haphazardly"
          }
        ]
      }
    ]
  },
  {
    "category": "english",
    "subCategory": "authors and books",
    "quizId": "english-authors-books",
    "quizName": "English Authors and Books Quiz",
    "img": "/images/categories/english.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Choose the author associated with the book: 'To Kill a Mockingbird'.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "George Orwell"
          },
          {
            "id": "b",
            "text": "Mark Twain"
          },
          {
            "id": "c",
            "text": "Harper Lee"
          },
          {
            "id": "d",
            "text": "Ernest Hemingway"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Select the novel written by Aldous Huxley: 'Brave New World'.",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "1984"
          },
          {
            "id": "b",
            "text": "Animal Farm"
          },
          {
            "id": "c",
            "text": "The Great Gatsby"
          },
          {
            "id": "d",
            "text": "Brave New World"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Match the author with the respective classic short story collection: Edgar Allan Poe – 'The Tell-Tale Heart', 'The Fall of the House of Usher', etc.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Stephen King"
          },
          {
            "id": "b",
            "text": "Ray Bradbury"
          },
          {
            "id": "c",
            "text": "Edgar Allan Poe"
          },
          {
            "id": "d",
            "text": "Roald Dahl"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Identify the playwright behind the tragedy: 'Romeo and Juliet'.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "William Shakespeare"
          },
          {
            "id": "b",
            "text": "Christopher Marlowe"
          },
          {
            "id": "c",
            "text": "Ben Jonson"
          },
          {
            "id": "d",
            "text": "Geoffrey Chaucer"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Associate the author with the novel: 'The Catcher in the Rye'.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "F. Scott Fitzgerald"
          },
          {
            "id": "b",
            "text": "J.D. Salinger"
          },
          {
            "id": "c",
            "text": "John Steinbeck"
          },
          {
            "id": "d",
            "text": "Ernest Hemingway"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Guess the writer of the epic poem: 'Paradise Lost'.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Samuel Taylor Coleridge"
          },
          {
            "id": "b",
            "text": "John Milton"
          },
          {
            "id": "c",
            "text": "William Blake"
          },
          {
            "id": "d",
            "text": "Percy Bysshe Shelley"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Connect the poet to the masterpiece: 'The Raven'.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Henry David Thoreau"
          },
          {
            "id": "b",
            "text": "Edgar Allan Poe"
          },
          {
            "id": "c",
            "text": "Ralph Waldo Emerson"
          },
          {
            "id": "d",
            "text": "Walt Whitman"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Name the author of the dystopian series starting with 'The Hunger Games': Suzanne Collins.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Veronica Roth"
          },
          {
            "id": "b",
            "text": "Suzanne Collins"
          },
          {
            "id": "c",
            "text": "Rick Riordan"
          },
          {
            "id": "d",
            "text": "Lauren Oliver"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Recall the fantasy author famous for creating Middle-earth: J.R.R. Tolkien.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "George R.R. Martin"
          },
          {
            "id": "b",
            "text": "J.K. Rowling"
          },
          {
            "id": "c",
            "text": "J.R.R. Tolkien"
          },
          {
            "id": "d",
            "text": "Philip Pullman"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Find the female author responsible for writing 'Jane Eyre': Charlotte Bronte.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Emily Bronte"
          },
          {
            "id": "b",
            "text": "Jane Austen"
          },
          {
            "id": "c",
            "text": "Charlotte Bronte"
          },
          {
            "id": "d",
            "text": "Margaret Mitchell"
          }
        ]
      }
    ]
  },
  {
    "category": "business and economics",
    "subCategory": "finance",
    "quizId": "business-finance",
    "quizName": "Finance Quiz",
    "img": "/images/categories/business.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Choose the financial instrument characterized by periodic interest payments alongside principal repayments",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Common Stock"
          },
          {
            "id": "b",
            "text": "Mutual Fund"
          },
          {
            "id": "c",
            "text": "Bond"
          },
          {
            "id": "d",
            "text": "Real Estate Investment Trust (REIT)"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Identify the component of the balance sheet equation: Assets = Liabilities + ? .",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Expenses"
          },
          {
            "id": "b",
            "text": "Liabilities"
          },
          {
            "id": "c",
            "text": "Equity"
          },
          {
            "id": "d",
            "text": "Revenues"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Select the accounting principle requiring companies to report revenues and expenses in the period they actually occur, not when cash changes hands ?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Modified Cash Basis"
          },
          {
            "id": "b",
            "text": "Accrual Accounting"
          },
          {
            "id": "c",
            "text": "Cash Basis"
          },
          {
            "id": "d",
            "text": "Hybrid Method"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Determine the investor’s return calculated by dividing income earned by investment cost ?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Return on Capital (ROC)"
          },
          {
            "id": "b",
            "text": "Total Return"
          },
          {
            "id": "c",
            "text": "Yield"
          },
          {
            "id": "d",
            "text": "Price-to-Earnings Ratio (P/E)"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Identify the risk measurement comparing portfolio returns against benchmarks representing market performance ?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Beta"
          },
          {
            "id": "b",
            "text": "Standard Deviation"
          },
          {
            "id": "c",
            "text": "Alpha"
          },
          {
            "id": "d",
            "text": "Value at Risk (VaR)"
          }
        ]
      },
      {
        "id": "q6",
        "question": "State the fundamental analysis approach focusing on individual securities ?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Quantitative Analysis"
          },
          {
            "id": "b",
            "text": "Behavioral Finance"
          },
          {
            "id": "c",
            "text": "Technical Analysis"
          },
          {
            "id": "d",
            "text": "Fundamental Analysis"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Specify the monetary policy tool enabling central banks to control money supply via open market operations ?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Reserve Requirements"
          },
          {
            "id": "b",
            "text": "Discount Window Lending"
          },
          {
            "id": "c",
            "text": "Open Market Operations"
          },
          {
            "id": "d",
            "text": "Interest Rate"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Describe the tax treatment applying long-term capital gains rates on assets held longer than a specified time frame ?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Short-Term Capital Gains Tax"
          },
          {
            "id": "b",
            "text": "Ordinary Income Tax"
          },
          {
            "id": "c",
            "text": "Long-Term Capital Gains Tax"
          },
          {
            "id": "d",
            "text": "Alternative Minimum Tax"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Select the insurance product safeguarding businesses against losses arising from business liabilities ?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Professional Liability Insurance"
          },
          {
            "id": "b",
            "text": "Property Insurance"
          },
          {
            "id": "c",
            "text": "Commercial Auto Insurance"
          },
          {
            "id": "d",
            "text": "Commercial General Liability Insurance"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Point out the asset pricing model measuring expected stock returns concerning systematic risks ?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Modern Portfolio Theory (MPT)"
          },
          {
            "id": "b",
            "text": "Three-Factor Model"
          },
          {
            "id": "c",
            "text": "Capital Asset Pricing Model (CAPM)"
          },
          {
            "id": "d",
            "text": "Arbitrage Pricing Theory (APT)"
          }
        ]
      }
    ]
  },
  {
    "category": "business and economics",
    "subCategory": "companies",
    "quizId": "business-companies",
    "quizName": "Companies Quiz",
    "img": "/images/categories/business.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Link the corporation with its popular e-commerce platform?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Alibaba Group Holding Limited"
          },
          {
            "id": "b",
            "text": "eBay Inc."
          },
          {
            "id": "c",
            "text": "Amazon.com, Inc."
          },
          {
            "id": "d",
            "text": "Rakuten, Inc."
          }
        ]
      },
      {
        "id": "q2",
        "question": "Relate the multinational technology firm specializing in search engines, cloud computing, and online advertising?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Microsoft Corporation"
          },
          {
            "id": "b",
            "text": "International Business Machines Corporation (IBM)"
          },
          {
            "id": "c",
            "text": "Alphabet Inc. (Google)"
          },
          {
            "id": "d",
            "text": "Oracle Corporation"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Identify the electric vehicle manufacturer led by Elon Musk?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "General Motors Company"
          },
          {
            "id": "b",
            "text": "Ford Motor Company"
          },
          {
            "id": "c",
            "text": "Lucid Motors Inc."
          },
          {
            "id": "d",
            "text": "Tesla, Inc."
          }
        ]
      },
      {
        "id": "q4",
        "question": "Pair the global social media and networking service provider?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Twitter, Inc."
          },
          {
            "id": "b",
            "text": "Snap Inc."
          },
          {
            "id": "c",
            "text": "ByteDance Ltd. (TikTok)"
          },
          {
            "id": "d",
            "text": "Facebook, Inc."
          }
        ]
      },
      {
        "id": "q5",
        "question": "Combine the financial services company offering banking, investing, credit cards, loans, and payment services worldwide?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bank of America Corporation"
          },
          {
            "id": "b",
            "text": "Goldman Sachs Group, Inc."
          },
          {
            "id": "c",
            "text": "Wells Fargo & Company"
          },
          {
            "id": "d",
            "text": "JPMorgan Chase & Co."
          }
        ]
      },
      {
        "id": "q6",
        "question": "Attach the consumer electronics and software company recognized for producing smartphones, tablets, laptops, personal computers, and smartwatches?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Microsoft Corporation"
          },
          {
            "id": "b",
            "text": "Samsung Electronics Co., Ltd."
          },
          {
            "id": "c",
            "text": "Sony Corporation"
          },
          {
            "id": "d",
            "text": "Apple Inc."
          }
        ]
      },
      {
        "id": "q7",
        "question": "Select the Dutch multinational professional services network and holding company?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Deloitte Touche Tohmatsu Limited (DTTL)"
          },
          {
            "id": "b",
            "text": "Ernst & Young Global Limited (EY)"
          },
          {
            "id": "c",
            "text": "KPMG International Cooperative (KPMG)"
          },
          {
            "id": "d",
            "text": "PricewaterhouseCoopers (PwC)"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Join the German multinational automotive manufacturing company?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mercedes-Benz Group AG"
          },
          {
            "id": "b",
            "text": "Volkswagen AG"
          },
          {
            "id": "c",
            "text": "Audi AG"
          },
          {
            "id": "d",
            "text": "BMW AG"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Pick the Chinese multinational technology company designing, developing, manufacturing, and selling electronic products globally?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Lenovo Group Limited"
          },
          {
            "id": "b",
            "text": "ZTE Corporation"
          },
          {
            "id": "c",
            "text": "OPPO Mobile Telecommunications Corp., Ltd."
          },
          {
            "id": "d",
            "text": "Xiaomi Corporation"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Distinguish the French multinational food processing and Beverage company?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Nestlé S.A."
          },
          {
            "id": "b",
            "text": "PepsiCo, Inc."
          },
          {
            "id": "c",
            "text": "The Coca-Cola Company"
          },
          {
            "id": "d",
            "text": "Danone SA"
          }
        ]
      }
    ]
  },
  {
    "category": "business and economics",
    "subCategory": "entrepreneurship",
    "quizId": "business-entrepreneurship",
    "quizName": "Entrepreneurship Quiz",
    "img": "/images/categories/business.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Classify the stage describing entrepreneurs identifying potential opportunities in markets, industries, or niches before establishing a venture?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Opportunity Development Stage"
          },
          {
            "id": "b",
            "text": "Seed Money Stage"
          },
          {
            "id": "c",
            "text": "Startup Stage"
          },
          {
            "id": "d",
            "text": "Opportunity Recognition Stage"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Identify the strategy adopted by startups aiming to minimize production costs and quickly enter markets?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Focus Strategy"
          },
          {
            "id": "b",
            "text": "Low-Cost Strategy"
          },
          {
            "id": "c",
            "text": "Differentiation Strategy"
          },
          {
            "id": "d",
            "text": "Integration Strategy"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Determine the legal framework protecting intellectual property rights granted to inventors and creators for limited periods?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Copyrights"
          },
          {
            "id": "b",
            "text": "Trademarks"
          },
          {
            "id": "c",
            "text": "Patents"
          },
          {
            "id": "d",
            "text": "Trade Secrets"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Select the essential element characterizing intrapreneurship inside large corporations?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Centralized decision making"
          },
          {
            "id": "b",
            "text": "Adherence to strict guidelines"
          },
          {
            "id": "c",
            "text": "Empowering employees to innovate and take risks"
          },
          {
            "id": "d",
            "text": "Top-down management style"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Specify the process involving customer feedback loops, iterations, and pivots to develop minimum viable products (MVPs)?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Agile Development"
          },
          {
            "id": "b",
            "text": "Waterfall Model"
          },
          {
            "id": "c",
            "text": "Lean Startup Approach"
          },
          {
            "id": "d",
            "text": "Scrum Framework"
          }
        ]
      },
      {
        "id": "q6",
        "question": "State the main purpose of crowdfunding platforms connecting aspiring entrepreneurs with numerous investors?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Creating public awareness campaigns"
          },
          {
            "id": "b",
            "text": "Providing mentorship programs"
          },
          {
            "id": "c",
            "text": "Facilitating international trade deals"
          },
          {
            "id": "d",
            "text": "Financing early-stage projects or ventures"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Choose the common reason driving entrepreneurs toward serial entrepreneurship?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Access to higher compensation packages"
          },
          {
            "id": "b",
            "text": "Building wealth faster"
          },
          {
            "id": "c",
            "text": "Desire for independence and autonomy"
          },
          {
            "id": "d",
            "text": "Less competition compared to existing markets"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which document describes the ownership structure, duties, privileges, and protection measures of shareholders?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Articles of Organization"
          },
          {
            "id": "b",
            "text": "Memorandum of Understanding"
          },
          {
            "id": "c",
            "text": "Partnership Agreement"
          },
          {
            "id": "d",
            "text": "Articles of Association"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Identify the main source of funding for startup firms seeking external financing?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Personal Savings"
          },
          {
            "id": "b",
            "text": "Bank Loans"
          },
          {
            "id": "c",
            "text": "Angel Investors"
          },
          {
            "id": "d",
            "text": "Venture Capital"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Determine the most widely practiced method allowing freelancers to earn income by completing temporary tasks assigned by clients?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Remote Job Boards"
          },
          {
            "id": "b",
            "text": "Fractional Ownership Models"
          },
          {
            "id": "c",
            "text": "Subscription-based Services"
          },
          {
            "id": "d",
            "text": "Gig Economy Platforms"
          }
        ]
      }
    ]
  },
  {
    "category": "business and economics",
    "subCategory": "stock markets",
    "quizId": "business-stock-markets",
    "quizName": "Stock Markets Quiz",
    "img": "/images/categories/business.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Select the primary stock exchange in India based on market capitalization?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bombay Stock Exchange (BSE)"
          },
          {
            "id": "b",
            "text": "Ahmedabad Stock Exchange (ASE)"
          },
          {
            "id": "c",
            "text": "Calcutta Stock Exchange (CSE)"
          },
          {
            "id": "d",
            "text": "National Stock Exchange (NSE)"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Determine the index tracking the performance of stocks listed on BSE's trading platform for well-established mid-cap companies?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "BSE Small Cap Index"
          },
          {
            "id": "b",
            "text": "BSE SENSEX"
          },
          {
            "id": "c",
            "text": "BSE Teck Index"
          },
          {
            "id": "d",
            "text": "BSE MidCap Index"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Identify the flagship equity indices comprised of 30 actively traded stocks representing various sectors of the Indian economy?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "FTSE India 100 Index"
          },
          {
            "id": "b",
            "text": "MSCI India Index"
          },
          {
            "id": "c",
            "text": "NIFTY 50 Index"
          },
          {
            "id": "d",
            "text": "S&P BSE SENSEX"
          }
        ]
      },
      {
        "id": "q4",
        "question": "State the regulatory body governing the functioning of security markets in India, including stock exchanges, mutual funds, brokers, and depositories?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ministry of Corporate Affairs"
          },
          {
            "id": "b",
            "text": "Reserve Bank of India (RBI)"
          },
          {
            "id": "c",
            "text": "Forwards Market Commission (FMC)"
          },
          {
            "id": "d",
            "text": "Security and Exchange Board of India (SEBI)"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Identify the secondary stock exchange serving regional traders in western India?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Multi Commodity Exchange (MCX)"
          },
          {
            "id": "b",
            "text": "National Multi-Commodity Exchange (NMCE)"
          },
          {
            "id": "c",
            "text": "Bombay Stock Exchange (BSE)"
          },
          {
            "id": "d",
            "text": "National Stock Exchange of India (NSE)"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Select the unified clearing house facilitating trades executed on multiple exchanges?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Indian Clearing Corporation Ltd. (ICCL)"
          },
          {
            "id": "b",
            "text": "Metropolitan Stock Exchange of India Ltd. (MSEI)-Clearing Corporation"
          },
          {
            "id": "c",
            "text": "National Securities Clearing Corporation Ltd. (NSCCL)"
          },
          {
            "id": "d",
            "text": "Clearing Corporation of India Ltd. (CCIL)"
          }
        ]
      },
      {
        "id": "q7",
        "question": "State the largest dematerialized account holder catering to retail customers in terms of active accounts?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Central Depository Services (CDSL)"
          },
          {
            "id": "b",
            "text": "Custodial Services of India Ltd. (CSIL)"
          },
          {
            "id": "c",
            "text": "Sharepro Services Private Ltd."
          },
          {
            "id": "d",
            "text": "National Securities Depository Limited (NSDL)"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Identify the leading commodity derivatives exchange regulated by SEBI?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Universal Commodity Exchange (UCX)"
          },
          {
            "id": "b",
            "text": "Indian Commodity Exchange (ICEX)"
          },
          {
            "id": "c",
            "text": "National Commodity and Derivatives Exchange (NCDEX)"
          },
          {
            "id": "d",
            "text": "Multi Commodity Exchange of India Ltd. (MCX)"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Determine the index calculating the weighted average price movements of selected bluechip stocks listed on NSE?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "CTSE (Consumer Price Index for Industrial Workers)"
          },
          {
            "id": "b",
            "text": "CRISIL Composite Bond Index Series"
          },
          {
            "id": "c",
            "text": "CNX IT Index"
          },
          {
            "id": "d",
            "text": "NIFTY 50 Index"
          }
        ]
      }
    ]
  },
  {
    "category": "travel",
    "subCategory": "world capitals",
    "quizId": "travel-world-capitals",
    "quizName": "World Capitals Quiz",
    "img": "/images/categories/travel.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Identify the capital city of Australia:",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Melbourne"
          },
          {
            "id": "b",
            "text": "Canberra"
          },
          {
            "id": "c",
            "text": "Sydney"
          },
          {
            "id": "d",
            "text": "Brisbane"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Match the African country with its capital city:",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Malawi – Lilongwe"
          },
          {
            "id": "b",
            "text": "Zambia – Lusaka"
          },
          {
            "id": "c",
            "text": "Kenya – Nairobi"
          },
          {
            "id": "d",
            "text": "Uganda – Kampala"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Select the capital city of Brazil:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Porto Alegre"
          },
          {
            "id": "b",
            "text": "Curitiba"
          },
          {
            "id": "c",
            "text": "Recife"
          },
          {
            "id": "d",
            "text": "Brasilia"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Determine the capital city of China:",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Beijing"
          },
          {
            "id": "b",
            "text": "Shanghai"
          },
          {
            "id": "c",
            "text": "Guangzhou"
          },
          {
            "id": "d",
            "text": "Shenzhen"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Identify the capital city of France:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Marseille"
          },
          {
            "id": "b",
            "text": "Lyon"
          },
          {
            "id": "c",
            "text": "Nantes"
          },
          {
            "id": "d",
            "text": "Paris"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Match the European country with its capital city:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Norway – Oslo"
          },
          {
            "id": "b",
            "text": "Sweden – Stockholm"
          },
          {
            "id": "c",
            "text": "Finland – Helsinki"
          },
          {
            "id": "d",
            "text": "Denmark – Copenhagen"
          }
        ]
      },
      {
        "id": "q7",
        "question": "State the capital city of Indonesia:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Medan"
          },
          {
            "id": "b",
            "text": "Semarang"
          },
          {
            "id": "c",
            "text": "Surabaya"
          },
          {
            "id": "d",
            "text": "Jakarta"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Determine the capital city of Japan:",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Tokyo"
          },
          {
            "id": "b",
            "text": "Yokohama"
          },
          {
            "id": "c",
            "text": "Osaka"
          },
          {
            "id": "d",
            "text": "Nagoya"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Identify the capital city of Russia:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Saint Petersburg"
          },
          {
            "id": "b",
            "text": "Ekaterinburg"
          },
          {
            "id": "c",
            "text": "Moscow"
          },
          {
            "id": "d",
            "text": "Novosibirsk"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Determine the capital city of South Korea:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Daegu"
          },
          {
            "id": "b",
            "text": "Busan"
          },
          {
            "id": "c",
            "text": "Incheon"
          },
          {
            "id": "d",
            "text": "Seoul"
          }
        ]
      }
    ]
  },
  {
    "category": "travel",
    "subCategory": "tourist attractions",
    "quizId": "travel-tourist-attractions",
    "quizName": "Tourist Attractions Quiz",
    "img": "/images/categories/travel.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Identify the iconic monument constructed by Emperor Shah Jahan in honor of his wife Mumtaz Mahal",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Qutub Minar"
          },
          {
            "id": "b",
            "text": "Charminar"
          },
          {
            "id": "c",
            "text": "Gateway of India"
          },
          {
            "id": "d",
            "text": "Taj Mahal"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Select the hill station nestled amidst the Western Ghats mountain range, noted for tea plantations and colonial architecture",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Darjeeling"
          },
          {
            "id": "b",
            "text": "Shimla"
          },
          {
            "id": "c",
            "text": "Nainital"
          },
          {
            "id": "d",
            "text": "Ooty"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Determine the religious center housing the Golden Temple, sacred to Sikhism, in Amritsar, Punjab",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Amrit Sarovar"
          },
          {
            "id": "b",
            "text": "Gurdwara Darbar Sahib"
          },
          {
            "id": "c",
            "text": "Baisakhi Celebrations"
          },
          {
            "id": "d",
            "text": "Langar Ceremony"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Identify the coastal town in Kerala famed for its backwaters, Ayurvedic treatments, and traditional Kathakali performances",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Kovalam"
          },
          {
            "id": "b",
            "text": "Varkala"
          },
          {
            "id": "c",
            "text": "Thiruvananthapuram"
          },
          {
            "id": "d",
            "text": "Alappuzha"
          }
        ]
      },
      {
        "id": "q5",
        "question": "State the northernmost point of India accessible to civilians, located in Ladakh, Jammu and Kashmir",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Zero Point"
          },
          {
            "id": "b",
            "text": "Khardung La"
          },
          {
            "id": "c",
            "text": "Pangong Lake"
          },
          {
            "id": "d",
            "text": "Nubra Valley"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Identify the temple complex devoted to Lord Venkateshwara on the Seven Hills in Andhra Pradesh",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Srirangam Ranganathaswamy Temple"
          },
          {
            "id": "b",
            "text": "Padmanabhaswamy Temple"
          },
          {
            "id": "c",
            "text": "Meenakshi Amman Temple"
          },
          {
            "id": "d",
            "text": "Tirumala Venkateswara Temple"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Determine the fortified desert city founded by Maharaja Jai Singh II in the early 18th century, serving as the capital of Rajasthan state",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Jodhpur"
          },
          {
            "id": "b",
            "text": "Jaisalmer"
          },
          {
            "id": "c",
            "text": "Udaipur"
          },
          {
            "id": "d",
            "text": "Jaipur"
          }
        ]
      }
    ]
  },
  {
    "category": "travel",
    "subCategory": "famous landmarks",
    "quizId": "travel-famous-landmarks",
    "quizName": "Famous Landmarks Quiz",
    "img": "/images/categories/travel.png",
    "fees": 100,
    "winamount": 2000,
    "questions": [
      {
        "id": "q1",
        "question": "Identify the historical gateway symbolizing Mumbai's rich maritime heritage",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Arc de Triomphe"
          },
          {
            "id": "b",
            "text": "Statue of Liberty"
          },
          {
            "id": "c",
            "text": "Gate of Heavenly Peace"
          },
          {
            "id": "d",
            "text": "Gateway of India"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Match the architectural wonder with its location: Qutub Minar (Delhi); Charminar (Hyderabad); Lotus Temple (Delhi); Tawang Monastery (Arunachal Pradesh)",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Delhi"
          },
          {
            "id": "b",
            "text": "Hyderabad"
          },
          {
            "id": "c",
            "text": "Delhi"
          },
          {
            "id": "d",
            "text": "Arunachal Pradesh"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Select the magnificent palace showcasing Indo-Sarcenic architecture, commissioned by Sir Frederick Law in Mysore, Karnataka",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mysore Palace"
          },
          {
            "id": "b",
            "text": "City Palace"
          },
          {
            "id": "c",
            "text": "Lake Palace"
          },
          {
            "id": "d",
            "text": "Umaid Bhawan Palace"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Determine the cave temples carved into Ellora's basalt cliffs near Aurangabad, Maharashtra, illustrating Buddhist, Hindu, and Jain art",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Badami Cave Temples"
          },
          {
            "id": "b",
            "text": "Aihole Temples"
          },
          {
            "id": "c",
            "text": "Ellora Caves"
          },
          {
            "id": "d",
            "text": "Undavalli Caves"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Identify the largest monastery in India, settled amidst the mountains in Tawang, Arunachal Pradesh",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mahabodhi Temple"
          },
          {
            "id": "b",
            "text": "Golden Temple"
          },
          {
            "id": "c",
            "text": "Thiksey Monastery"
          },
          {
            "id": "d",
            "text": "Tawang Monastery"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Match the lake with its location: Dal Lake (Kashmir); Pichola Lake (Rajasthan); Loktak Lake (Manipur); Chilika Lake (Odisha)",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Kashmir"
          },
          {
            "id": "b",
            "text": "Rajasthan"
          },
          {
            "id": "c",
            "text": "Manipur"
          },
          {
            "id": "d",
            "text": "Odisha"
          }
        ]
      },
      {
        "id": "q7",
        "question": "State the ancient sun temple dedicated to Surya, standing tall on the Konark coastline, Odisha",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Kailasa Temple"
          },
          {
            "id": "b",
            "text": "Somnath Temple"
          },
          {
            "id": "c",
            "text": "Lingaraja Temple"
          },
          {
            "id": "d",
            "text": "Sun Temple"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Identify the colossal Statue of Unity, commemorating Vallabhbhai Patel, towering beside the Narmada River in Gujarat",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sardar Patel Memorial"
          },
          {
            "id": "b",
            "text": "Subhash Chandra Bose Statue"
          },
          {
            "id": "c",
            "text": "B.R. Ambedkar Memorial"
          },
          {
            "id": "d",
            "text": "Statue of Unity"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Determine the holy city situated along the bank of river Ganges, venerated for the presence of prominent ghats and temples",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Haridwar"
          },
          {
            "id": "b",
            "text": "Mathura"
          },
          {
            "id": "c",
            "text": "Pushkar"
          },
          {
            "id": "d",
            "text": "Varanasi"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Match the dam with its location: Hirakud Dam (Odisha); Tehri Dam (Uttarakhand); Sardar Sarovar Dam (Gujarat); Bhakra Nangal Dam (Himachal Pradesh)",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Odisha"
          },
          {
            "id": "b",
            "text": "Uttarakhand"
          },
          {
            "id": "c",
            "text": "Gujarat"
          },
          {
            "id": "d",
            "text": "Himachal Pradesh"
          }
        ]
      }
    ]
  },
  {
    "category": "math and logic",
    "subCategory": "algebra",
    "quizId": "math-algebra",
    "quizName": "Algebra Quiz",
    "img": "/images/categories/maths.png",
    "fees": 100,
    "winamount": 2000,
    "questions": [
      {
        "id": "q1",
        "question": "Solve the linear equation: 2x + 3 = 7",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "x = 2"
          },
          {
            "id": "b",
            "text": "x = 3"
          },
          {
            "id": "c",
            "text": "x = 4"
          },
          {
            "id": "d",
            "text": "x = 5"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What is the value of y if 3y - 7 = 20?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "y = 3"
          },
          {
            "id": "b",
            "text": "y = 4"
          },
          {
            "id": "c",
            "text": "y = 5"
          },
          {
            "id": "d",
            "text": "y = 9"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Simplify the expression: 2(x - 3) + 4",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "2x - 2"
          },
          {
            "id": "b",
            "text": "2x - 6"
          },
          {
            "id": "c",
            "text": "2x - 8"
          },
          {
            "id": "d",
            "text": "2x - 9"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Factor the quadratic polynomial: x^2 + 5x + 6",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "(x + 2)(x + 3)"
          },
          {
            "id": "b",
            "text": "(x + 2)(x - 3)"
          },
          {
            "id": "c",
            "text": "(x - 2)(x + 3)"
          },
          {
            "id": "d",
            "text": "(x - 2)(x - 3)"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Find the roots of the quadratic equation: x^2 - 4x + 4 = 0",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "x = 1 ± √2"
          },
          {
            "id": "b",
            "text": "x = 2 ± √2"
          },
          {
            "id": "c",
            "text": "x = 2"
          },
          {
            "id": "d",
            "text": "x = 2 ± i"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Divide the expression: (x^2 + 3x + 2) ÷ (x + 1)",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "x + 2"
          },
          {
            "id": "b",
            "text": "x + 1"
          },
          {
            "id": "c",
            "text": "x - 2"
          },
          {
            "id": "d",
            "text": "x - 1"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Simplify the radical expression: √(16x^4)",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "4x²"
          },
          {
            "id": "b",
            "text": "4x"
          },
          {
            "id": "c",
            "text": "2x²"
          },
          {
            "id": "d",
            "text": "4√x"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Multiply the binomials: (2x - 3)(x + 4)",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "2x^2 + 5x - 12"
          },
          {
            "id": "b",
            "text": "2x^2 + 5x + 12"
          },
          {
            "id": "c",
            "text": "2x^2 - 5x - 12"
          },
          {
            "id": "d",
            "text": "2x^2 - 5x + 12"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Solve the absolute value equation: |2x - 3| = 5",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "x = 1"
          },
          {
            "id": "b",
            "text": "x = 4"
          },
          {
            "id": "c",
            "text": "x = 2"
          },
          {
            "id": "d",
            "text": "x = 5"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Write the inequality in interval notation: 2 ≤ x < 5",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "[2, 5)"
          },
          {
            "id": "b",
            "text": "(2, 5)"
          },
          {
            "id": "c",
            "text": "[2, 5]"
          },
          {
            "id": "d",
            "text": "(2, 5]"
          }
        ]
      }
    ]
  },
  {
    "category": "math and logic",
    "subCategory": "geometry",
    "quizId": "math-geometry",
    "quizName": "Geometry Quiz",
    "img": "/images/categories/maths.png",
    "fees": 100,
    "winamount": 2000,
    "questions": [
      {
        "id": "q1",
        "question": "Find the length of the diagonal of a rectangle with sides 4 units and 6 units.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "5"
          },
          {
            "id": "b",
            "text": "6"
          },
          {
            "id": "c",
            "text": "7.5"
          },
          {
            "id": "d",
            "text": "10"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Calculate the area of a triangle with base 8 cm and height 6 cm.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "24 cm²"
          },
          {
            "id": "b",
            "text": "32 cm²"
          },
          {
            "id": "c",
            "text": "40 cm²"
          },
          {
            "id": "d",
            "text": "48 cm²"
          }
        ]
      },
      {
        "id": "q3",
        "question": "What is the radius of a circle whose circumference is 20π inches?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "5"
          },
          {
            "id": "b",
            "text": "10"
          },
          {
            "id": "c",
            "text": "15"
          },
          {
            "id": "d",
            "text": "20"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Determine the surface area of a cylinder with a diameter of 12 cm and a height of 15 cm.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "540π cm²"
          },
          {
            "id": "b",
            "text": "660π cm²"
          },
          {
            "id": "c",
            "text": "720π cm²"
          },
          {
            "id": "d",
            "text": "900π cm²"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Calculate the volume of a rectangular prism with dimensions 3 ft × 4 ft × 5 ft.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "24 cu ft"
          },
          {
            "id": "b",
            "text": "40 cu ft"
          },
          {
            "id": "c",
            "text": "60 cu ft"
          },
          {
            "id": "d",
            "text": "120 cu ft"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Determine the measure of angle ABC in triangle ABC if AB = AC and angle BAC measures 30°.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "30°"
          },
          {
            "id": "b",
            "text": "60°"
          },
          {
            "id": "c",
            "text": "90°"
          },
          {
            "id": "d",
            "text": "120°"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Find the distance between points (3, 4) and (-2, 6) in the coordinate plane.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "5"
          },
          {
            "id": "b",
            "text": "7"
          },
          {
            "id": "c",
            "text": "8"
          },
          {
            "id": "d",
            "text": "10"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What is the sum of the interior angles of a polygon with 10 sides?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "900°"
          },
          {
            "id": "b",
            "text": "1080°"
          },
          {
            "id": "c",
            "text": "1260°"
          },
          {
            "id": "d",
            "text": "1440°"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Calculate the area of an equilateral triangle with sides 6 units long.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "9√3 sq units"
          },
          {
            "id": "b",
            "text": "12√3 sq units"
          },
          {
            "id": "c",
            "text": "18 sq units"
          },
          {
            "id": "d",
            "text": "36√3 sq units"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Determine the lateral area of a pyramid with base edge length 8 units and slant height 6 units.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "24√3 sq units"
          },
          {
            "id": "b",
            "text": "48√3 sq units"
          },
          {
            "id": "c",
            "text": "64√3 sq units"
          },
          {
            "id": "d",
            "text": "96√3 sq units"
          }
        ]
      }
    ]
  },
  {
    "category": "math and logic",
    "subCategory": "logical reasoning",
    "quizId": "math-logical-reasoning",
    "quizName": "Logical Reasoning Quiz",
    "img": "/images/categories/maths.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which statement completes the argument: If it snows heavily today, schools will close. Therefore...",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "There will be no snow tomorrow."
          },
          {
            "id": "b",
            "text": "It is winter season now."
          },
          {
            "id": "c",
            "text": "Schools are prepared for emergencies."
          },
          {
            "id": "d",
            "text": "Schools will be closed today."
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which statement contradicts the proposition: Every human is mortal.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Some humans are immortal."
          },
          {
            "id": "b",
            "text": "Most animals are mortal."
          },
          {
            "id": "c",
            "text": "Aliens don't exist."
          },
          {
            "id": "d",
            "text": "People die eventually."
          }
        ]
      },
      {
        "id": "q3",
        "question": "Is the following conditional true or false: If birds can sing, then trees have leaves.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "True"
          },
          {
            "id": "b",
            "text": "False"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Evaluate the validity of the syllogistic argument: All mammals are warm-blooded. Whales are mammals. Hence, whales are warm-blooded.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Valid"
          },
          {
            "id": "b",
            "text": "Invalid"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Determine the truth value of the statement: Dogs have four legs AND cats have nine lives.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "True"
          },
          {
            "id": "b",
            "text": "False"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Does the contrapositive of the following implication hold true?: If a person studies hard, they get good grades.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "If a student doesn't study hard, they won't receive bad grades."
          },
          {
            "id": "b",
            "text": "If a student gets bad grades, they didn't study."
          },
          {
            "id": "c",
            "text": "If a person fails an exam, they didn't study."
          },
          {
            "id": "d",
            "text": "If a student receives bad grades, they studied poorly."
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which statement negates the proposition: All politicians lie?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Some politicians never lie."
          },
          {
            "id": "b",
            "text": "Not every politician tells the truth."
          },
          {
            "id": "c",
            "text": "Politicians sometimes tell the truth."
          },
          {
            "id": "d",
            "text": "There exists a honest politician."
          }
        ]
      },
      {
        "id": "q8",
        "question": "Decide if the following statement is logically equivalent to its converse: If a figure is a rhombus, then it has parallel sides.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "True"
          },
          {
            "id": "b",
            "text": "False"
          }
        ]
      },
      {
        "id": "q9",
        "question": "What is the inverse of the statement: Only introverts read books?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Extroverts never read books."
          },
          {
            "id": "b",
            "text": "Reading books makes someone extroverted."
          },
          {
            "id": "c",
            "text": "Introverts exclusively read books."
          },
          {
            "id": "d",
            "text": "Extroverts read books too."
          }
        ]
      },
      {
        "id": "q10",
        "question": "Test the validity of the following categorical syllogism: Some athletes are intelligent. No students are lazy. Thus, some intelligent beings aren't students.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Valid"
          },
          {
            "id": "b",
            "text": "Invalid"
          }
        ]
      }
    ]
  },
  {
    "category": "entertainment",
    "subCategory": "bollywood",
    "quizId": "entertainment-bollywood",
    "quizName": "Bollywood Quiz",
    "img": "/images/categories/entertainment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which SRK-starrer movie revolves around the theme of surrogacy and raises ethical concerns surrounding the practice?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "My Name Is Khan"
          },
          {
            "id": "b",
            "text": "Dilwale Dulhania Le Jayenge"
          },
          {
            "id": "c",
            "text": "Kuch Kuch Hota Hai"
          },
          {
            "id": "d",
            "text": "Kabhi Khushi Kabhie Gham..."
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which superstar featured in a double role as father and son in Sooraj Barjatya's family drama, 'Vivah'?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Anil Kapoor"
          },
          {
            "id": "b",
            "text": "Rishi Kapoor"
          },
          {
            "id": "c",
            "text": "Jeetendra"
          },
          {
            "id": "d",
            "text": "Dharmendra"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Directed by Imtiaz Ali, which romantic musical follows the journey of two strangers bound by fate and destiny as they cross paths repeatedly?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Jab We Met"
          },
          {
            "id": "b",
            "text": "Love Aaj Kal"
          },
          {
            "id": "c",
            "text": "Tamasha"
          },
          {
            "id": "d",
            "text": "Highway"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Set in the era of the Indian Independence movement, Ashutosh Gowariker's magnum opus depicts the courage of Indian freedom fighters in their struggle against British colonizers.",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mohenjo Daro"
          },
          {
            "id": "b",
            "text": "Swades"
          },
          {
            "id": "c",
            "text": "Jodhaa Akbar"
          },
          {
            "id": "d",
            "text": "Lagaan"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Featuring Aishwarya Rai Bachchan and Hrithik Roshan, this dance extravaganza highlights the cultural fusion of East meets West, captivating audiences with visually striking choreography.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Dhoom 2"
          },
          {
            "id": "b",
            "text": "Jodhaa Akbar"
          },
          {
            "id": "c",
            "text": "Dil To Pagal Hai"
          },
          {
            "id": "d",
            "text": "Koi... Mil Gaya"
          }
        ]
      },
      {
        "id": "q6",
        "question": "This biographical crime thriller chronicles the rise and fall of gangster Dawood Ibrahim, delving deep into Mumbai's criminal underworld.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Once Upon a Time in Mumbaai"
          },
          {
            "id": "b",
            "text": "Company"
          },
          {
            "id": "c",
            "text": "Black Friday"
          },
          {
            "id": "d",
            "text": "Shootout at Lokhandwala"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which Priyanka Chopra-starrer film explores themes of mental health, identity crisis, and self-discovery through a road trip adventure?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Fashion"
          },
          {
            "id": "b",
            "text": "Don"
          },
          {
            "id": "c",
            "text": "Mary Kom"
          },
          {
            "id": "d",
            "text": "Barfi!"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Based on Chetan Bhagat's novel, this coming-of-age romance unfolds the tale of two North Indians navigating life, love, and friendship in Sydney, Australia.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Two States"
          },
          {
            "id": "b",
            "text": "3 Idiots"
          },
          {
            "id": "c",
            "text": "Kai Po Che!"
          },
          {
            "id": "d",
            "text": "Hello"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Helmed by Sanjay Leela Bhansali, which epic historical romance narrates the tragic love story of a warrior princess and her beloved emperor?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Hum Dil De Chuke Sanam"
          },
          {
            "id": "b",
            "text": "Devdas"
          },
          {
            "id": "c",
            "text": "Bajirao Mastani"
          },
          {
            "id": "d",
            "text": "Padmaavat"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which Aamir Khan-starrer mystery thriller revolves around the investigation of a murder linked to the victim's dark secrets and hidden relationships?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Talaash"
          },
          {
            "id": "b",
            "text": "Ghajini"
          },
          {
            "id": "c",
            "text": "Rangeela"
          },
          {
            "id": "d",
            "text": "Raja Hindustani"
          }
        ]
      }
    ]
  },
  {
    "category": "entertainment",
    "subCategory": "hollywood",
    "quizId": "entertainment-hollywood",
    "quizName": "Hollywood Quiz",
    "img": "/images/categories/entertainment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which iconic line was delivered by Tom Hanks in the 1994 film Forest Gump – ‘Life _______’",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Is hard"
          },
          {
            "id": "b",
            "text": "Is beautiful"
          },
          {
            "id": "c",
            "text": "Is like a box of chocolates"
          },
          {
            "id": "d",
            "text": "Is complicated"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Who directed the critically acclaimed psychological thriller Memento in 2000?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Christopher Nolan"
          },
          {
            "id": "b",
            "text": "Steven Spielberg"
          },
          {
            "id": "c",
            "text": "Martin Scorsese"
          },
          {
            "id": "d",
            "text": "David Fincher"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Leonardo DiCaprio portrayed wealthy businessman Howard Hughes in which biographical drama released in 2004?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "The Aviator"
          },
          {
            "id": "b",
            "text": "Blood Diamond"
          },
          {
            "id": "c",
            "text": "Revolutionary Road"
          },
          {
            "id": "d",
            "text": "Inception"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which actress won her second Best Actress Oscar for her role as Margaret Thatcher in Iron Lady (2011)?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Emma Thompson"
          },
          {
            "id": "b",
            "text": "Helen Mirren"
          },
          {
            "id": "c",
            "text": "Meryl Streep"
          },
          {
            "id": "d",
            "text": "Viola Davis"
          }
        ]
      },
      {
        "id": "q5",
        "question": "In Titanic (1997), Jack Dawson famously drew Rose DeWitt Bukater posing nude wearing only a Heart of the Ocean necklace – true or false?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "True"
          },
          {
            "id": "b",
            "text": "False"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Complete the famous quote from Gladiator (2000): ‘Are you not entertained?! Is this not why you are here?’ asked Maximus Decimus Meridius.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "To fight for survival"
          },
          {
            "id": "b",
            "text": "For power and glory"
          },
          {
            "id": "c",
            "text": "For bread and circuses"
          },
          {
            "id": "d",
            "text": "Because they love blood sports"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which superhero franchise broke numerous records upon release in May 2012, generating over $207 million during its opening weekend?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Spider-Man"
          },
          {
            "id": "b",
            "text": "Avengers"
          },
          {
            "id": "c",
            "text": "Captain America"
          },
          {
            "id": "d",
            "text": "Thor"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What was the highest-grossing Pixar animated movie before Toy Story 4 was released in June 2019?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Finding Nemo"
          },
          {
            "id": "b",
            "text": "Up"
          },
          {
            "id": "c",
            "text": "The Incredibles"
          },
          {
            "id": "d",
            "text": "Finding Dory"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which legendary director made his acting debut playing himself alongside Leonardo DiCaprio in Once Upon a Time... in Hollywood (2019)?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Quentin Tarantino"
          },
          {
            "id": "b",
            "text": "Martin Scorsese"
          },
          {
            "id": "c",
            "text": "Clint Eastwood"
          },
          {
            "id": "d",
            "text": "Steven Spielberg"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Name the sequel to Top Gun (1986) starring Tom Cruise, Miles Teller, Jennifer Connelly, Jon Hamm, and Val Kilmer, scheduled for release in November 2022.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Top Gun: Maverick"
          },
          {
            "id": "b",
            "text": "Top Gun: Afterburn"
          },
          {
            "id": "c",
            "text": "Top Gun: Legacy"
          },
          {
            "id": "d",
            "text": "Top Gun: Skyfire"
          }
        ]
      }
    ]
  },
  {
    "category": "entertainment",
    "subCategory": "web series",
    "quizId": "entertainment-web-series",
    "quizName": "Web Series Quiz",
    "img": "/images/categories/entertainment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which popular Indian web series tells the story of four friends navigating life, relationships, and ambitions in Delhi?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "TVF Tripling"
          },
          {
            "id": "b",
            "text": "Scam 1992"
          },
          {
            "id": "c",
            "text": "Mirzapur"
          },
          {
            "id": "d",
            "text": "Panchayat"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Delhi Crime, Sacred Games, and Leila are examples of successful Indian crime dramas produced exclusively for which streaming platform?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Netflix"
          },
          {
            "id": "b",
            "text": "Prime Video"
          },
          {
            "id": "c",
            "text": "Disney+ Hotstar"
          },
          {
            "id": "d",
            "text": "ALTBalaji"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Set in small-town India, Little Things follows a couple's relationship throughout various stages of their lives. Who plays Kavya in the show?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mithila Palkar"
          },
          {
            "id": "b",
            "text": "Disha Patani"
          },
          {
            "id": "c",
            "text": "Prajakta Koli"
          },
          {
            "id": "d",
            "text": "Radhika Apte"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which Emmy award-winning dark comedy-drama anthology series explores stories revolving around death, grief, and mortality?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Black Mirror"
          },
          {
            "id": "b",
            "text": "Euphoria"
          },
          {
            "id": "c",
            "text": "Stranger Things"
          },
          {
            "id": "d",
            "text": "The Crown"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Created by Phoebe Waller-Bridge, Fleabag gained international fame for its candid exploration of a young woman's sexuality, family dynamics, and mental health struggles. On which streamer did it become widely accessible?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Netflix"
          },
          {
            "id": "b",
            "text": "Prime Video"
          },
          {
            "id": "c",
            "text": "Disney+"
          },
          {
            "id": "d",
            "text": "HBO Max"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Spanish-language Netflix Original chronicles the chaotic escapades of siblings Raquel, Diego, and Daniel Murillo living under one roof after their parents' divorce?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "La Casa de Papel"
          },
          {
            "id": "b",
            "text": "Élite"
          },
          {
            "id": "c",
            "text": "Money Heist"
          },
          {
            "id": "d",
            "text": "Dark Desire"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Produced by Reese Witherspoon and Nicole Kidman, Big Little Lies delves deep into the seemingly perfect lives of affluent Californians. Where can viewers find all seasons of this limited series?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Peacock"
          },
          {
            "id": "b",
            "text": "Paramount+"
          },
          {
            "id": "c",
            "text": "Hulu"
          },
          {
            "id": "d",
            "text": "HBO Max"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Set against the backdrop of New York City, Master of None follows Aziz Ansari's character Dev exploring adulthood, dating, and cultural expectations. Which streaming service carries this comedic drama?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Netflix"
          },
          {
            "id": "b",
            "text": "Hulu"
          },
          {
            "id": "c",
            "text": "Disney+"
          },
          {
            "id": "d",
            "text": "Apple TV+"
          }
        ]
      },
      {
        "id": "q9",
        "question": "This Israeli sci-fi horror sensation garnered global attention when Netflix picked up exclusive rights outside Israel. Name the groundbreaking dystopian thriller depicting humans fighting mechanical beings.",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Haunted"
          },
          {
            "id": "b",
            "text": "Dark Tourist"
          },
          {
            "id": "c",
            "text": "Fauda"
          },
          {
            "id": "d",
            "text": "When They See Us"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which Amazon Prime Video Original web series centers on the rise of four students becoming influential figures in the world of hip hop music in Chennai?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Hostel Daze"
          },
          {
            "id": "b",
            "text": "Made in Heaven"
          },
          {
            "id": "c",
            "text": "Mirzapur"
          },
          {
            "id": "d",
            "text": "Four More Shots Please!"
          }
        ]
      }
    ]
  },
  {
    "category": "entertainment",
    "subCategory": "short film",
    "quizId": "entertainment-short-film",
    "quizName": "Short Film Quiz",
    "img": "/images/categories/entertainment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Directed by Vasan Bala, the National Award-winning short film 'Pitta Kathalu' traces the journey of a boy growing up amidst street fights and martial arts training in Bengaluru. True or False?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "True"
          },
          {
            "id": "b",
            "text": "False"
          }
        ]
      },
      {
        "id": "q2",
        "question": "In 2019, Meghna Gulzar helmed the powerful short film 'Shut Up Sona', following the titular singer-songwriter battling societal norms and misogyny. This work premiered at which prestigious event?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Toronto Film Festival"
          },
          {
            "id": "b",
            "text": "Berlinale"
          },
          {
            "id": "c",
            "text": "Sundance Film Festival"
          },
          {
            "id": "d",
            "text": "Cannes Film Festival"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Winning accolades globally, Neeraj Ghaywan co-directed the poignant short film 'Geeli Pucchi'. Set in Varanasi, it shares a heartfelt narrative focusing on casteism, gender politics, and class struggle. Geeli Pucchi forms part of which anthological compilation?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ajeeb Daastaans"
          },
          {
            "id": "b",
            "text": "Ray"
          },
          {
            "id": "c",
            "text": "Navarasa"
          },
          {
            "id": "d",
            "text": "Lust Stories"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Academy Award-nominated animator Sanjay Patel introduced audiences to his heritage via the enchanting short film 'Sanjay's Super Team'. Combining Hindu mythology and contemporary culture, where did the seven-minute piece initially premiere?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Los Angeles Film Festival"
          },
          {
            "id": "b",
            "text": "South by Southwest (SxSW)"
          },
          {
            "id": "c",
            "text": "Telluride Film Festival"
          },
          {
            "id": "d",
            "text": "New York Film Festival"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Recognized internationally, the short film 'Watermelon Juice' sheds light on domestic violence affecting women in rural areas. Directed by Ruchi Joshi, which prominent female figure executive produced the production?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Zoya Akhtar"
          },
          {
            "id": "b",
            "text": "Meghna Gulzar"
          },
          {
            "id": "c",
            "text": "Guneet Monga"
          },
          {
            "id": "d",
            "text": "Anushka Sharma"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Directed by Juanjo Giménez Peña, 'Timecode' narrates a captivating tale centered on parking lot security guards whose friendship evolves uniquely. Winning several awards, including a Palme d'Or, this Spanish-language gem emerged victorious at which esteemed ceremony?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Cannes Film Festival"
          },
          {
            "id": "b",
            "text": "Venice Film Festival"
          },
          {
            "id": "c",
            "text": "Toronto Film Festival"
          },
          {
            "id": "d",
            "text": "Sundance Film Festival"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Directed by Konkona Sen Sharma, 'Death in the Gunj' is an Indie coming-of-age drama tracing the complexities faced by a shy student named Shyamal Chatterjee during a family trip. Initially conceived as a short film, which studio encouraged Konkona to expand it into a full-length feature?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Phantom Films"
          },
          {
            "id": "b",
            "text": "Yash Raj Films"
          },
          {
            "id": "c",
            "text": "Reliance Entertainment"
          },
          {
            "id": "d",
            "text": "UTV Motion Pictures"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Directed by Andrea Arnold, the emotionally charged British short film 'Wasp' bagged the Academy Award for Best Live Action Short Film in 2005. Focusing on social realism, the compelling work highlights the struggles of a single mother dealing with financial difficulties and personal turmoil. Wasp features which talented actress as the leading lady?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Kate Dickie"
          },
          {
            "id": "b",
            "text": "Maxine Peak"
          },
          {
            "id": "c",
            "text": "Naomi Harris"
          },
          {
            "id": "d",
            "text": "Samantha Morton"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Shortlisted for the 2021 BAFTAs and nominated for the Golden Lion award, the Danish short film 'The Present' beautifully illustrates the bond shared between father and daughter. Director Farah Nabulsi sensitively handles topics surrounding political strife and everyday resilience. Based on Palestinian artist Amer Shomali's graphic novel, what is the main gift presented in the storyline?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "A kitten"
          },
          {
            "id": "b",
            "text": "A toy car"
          },
          {
            "id": "c",
            "text": "A camera"
          },
          {
            "id": "d",
            "text": "A watch"
          }
        ]
      },
      {
        "id": "q10",
        "question": "The German-language short animation 'Two Balloons' follows the endearing adventure of two lemurs piloting hot air balloons over breathtaking landscapes. Nominated for the 2018 Academy Awards, who wrote and directed this visually stunning masterpiece?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mark C Smith"
          },
          {
            "id": "b",
            "text": "Marcos Abrahão"
          },
          {
            "id": "c",
            "text": "Alexey Alexeev"
          },
          {
            "id": "d",
            "text": "Jean-Charles Finck"
          }
        ]
      }
    ]
  },
  {
    "category": "entertainment",
    "subCategory": "oscar winning",
    "quizId": "entertainment-oscar-winning",
    "quizName": "Oscar Winning Quiz",
    "img": "/images/categories/entertainment.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Directed by Satyajit Ray, the live-action short film 'Two', originally titled 'Do Bhai', secured an Honorary Academy Award in 1959. Which notable institution screened the presentation ceremony?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "The Museum of Modern Art (MoMA)"
          },
          {
            "id": "b",
            "text": "Lincoln Center for the Performing Arts"
          },
          {
            "id": "c",
            "text": "Academy Museum of Motion Pictures"
          },
          {
            "id": "d",
            "text": "Tisch School of the Arts"
          }
        ]
      },
      {
        "id": "q2",
        "question": "'Period. End of Sentence.' won the Oscar in 2019. Centered on menstrual equity efforts in India, which state hosted the majority of the shoot?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Uttar Pradesh"
          },
          {
            "id": "b",
            "text": "Madhya Pradesh"
          },
          {
            "id": "c",
            "text": "Haryana"
          },
          {
            "id": "d",
            "text": "West Bengal"
          }
        ]
      },
      {
        "id": "q3",
        "question": "'The Last Bath' earned an Academy nomination in 2014. This French-language short hails from which North African country?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Libya"
          },
          {
            "id": "b",
            "text": "Algeria"
          },
          {
            "id": "c",
            "text": "Tunisia"
          },
          {
            "id": "d",
            "text": "Mauritania"
          }
        ]
      },
      {
        "id": "q4",
        "question": "The Italian neorealist classic 'Stella' triumphed at the 1956 Oscars. Whose performance resonated deeply as Stella?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Silvana Mangano"
          },
          {
            "id": "b",
            "text": "Anna Magnani"
          },
          {
            "id": "c",
            "text": "Elena Varzi"
          },
          {
            "id": "d",
            "text": "Sophia Loren"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Norwegian stop motion short 'The Danish Poet' features a poem recited by Kaspar Jørgensen. Which author penned it?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Henrik Nordbrandt"
          },
          {
            "id": "b",
            "text": "Tom Kristensen"
          },
          {
            "id": "c",
            "text": "Johan Ludvig Runeberg"
          },
          {
            "id": "d",
            "text": "Tove Ditlevsen"
          }
        ]
      },
      {
        "id": "q6",
        "question": "The Polish documentary short 'Our Curse' chronicles challenges faced by a couple raising their son Leo. What condition affected Leo?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Tracheoesophageal fistula"
          },
          {
            "id": "b",
            "text": "Congenital diaphragmatic hernia"
          },
          {
            "id": "c",
            "text": "Down syndrome"
          },
          {
            "id": "d",
            "text": "Spina bifida"
          }
        ]
      },
      {
        "id": "q7",
        "question": "The Swedish live-action short 'Listening' stars which young talent as Sebastian?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bill Skarsgård"
          },
          {
            "id": "b",
            "text": "Joel Kinnaman"
          },
          {
            "id": "c",
            "text": "Noomi Rapace"
          },
          {
            "id": "d",
            "text": "Alicia Vikander"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Hungarian animated short 'Sing' features music by which renowned composer?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Philip Glass"
          },
          {
            "id": "b",
            "text": "Arvo Pärt"
          },
          {
            "id": "c",
            "text": "John Adams"
          },
          {
            "id": "d",
            "text": "Terry Riley"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Australian documentary short 'Harvest of Shame' investigated migrant farmworker conditions. Which journalist led this investigation?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Edward R. Murrow"
          },
          {
            "id": "b",
            "text": "Walter Cronkite"
          },
          {
            "id": "c",
            "text": "Dan Rather"
          },
          {
            "id": "d",
            "text": "David Frost"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Experimental short 'Les Statues meurent aussi' (1950) by René Magritte is housed in which museum today?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Musée Magritte Museum"
          },
          {
            "id": "b",
            "text": "Centre Pompidou"
          },
          {
            "id": "c",
            "text": "Royal Museums of Fine Arts of Belgium"
          },
          {
            "id": "d",
            "text": "Louvre Abu Dhabi"
          }
        ]
      }
    ]
  },
  {
    "category": "sports",
    "subCategory": "cricket",
    "quizId": "sports-cricket",
    "quizName": "Cricket Quiz",
    "img": "/images/categories/sport.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which team holds the record for winning the most consecutive Test matches, achieving nine straight wins from Dec 2005 to Mar 2006?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Australia"
          },
          {
            "id": "b",
            "text": "England"
          },
          {
            "id": "c",
            "text": "India"
          },
          {
            "id": "d",
            "text": "South Africa"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Identify the youngest player ever to captain Australia in a One Day International match.",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ricky Ponting"
          },
          {
            "id": "b",
            "text": "Adam Gilchrist"
          },
          {
            "id": "c",
            "text": "Michael Clarke"
          },
          {
            "id": "d",
            "text": "Justin Langer"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Who hit six sixes in an over against Stuart Broad in the 2007 World T20?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "MS Dhoni"
          },
          {
            "id": "b",
            "text": "AB de Villiers"
          },
          {
            "id": "c",
            "text": "Brandon McCullum"
          },
          {
            "id": "d",
            "text": "Yuvraj Singh"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which bowler claimed the fastest fifty wickets in ODIs, reaching the mark in just 24 matches?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Brett Lee"
          },
          {
            "id": "b",
            "text": "Andrew Tye"
          },
          {
            "id": "c",
            "text": "Mitchell Johnson"
          },
          {
            "id": "d",
            "text": "Mitchell Starc"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Who scored the first double century in Women's ODI cricket, posting 204 against Denmark in 1997?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Belinda Clark"
          },
          {
            "id": "b",
            "text": "Mithali Raj"
          },
          {
            "id": "c",
            "text": "Suzie Bates"
          },
          {
            "id": "d",
            "text": "Charlotte Edwards"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which cricketer took all ten wickets in a Test innings against England in August 1980?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Malcolm Marshall"
          },
          {
            "id": "b",
            "text": "Courtney Walsh"
          },
          {
            "id": "c",
            "text": "Sir Richard Hadlee"
          },
          {
            "id": "d",
            "text": "Anil Kumble"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Who registered the highest individual score in Men's T20 Internationals, 172 off 92 balls vs Afghanistan in 2018?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Aaron Finch"
          },
          {
            "id": "b",
            "text": "Colin Munro"
          },
          {
            "id": "c",
            "text": "Evin Lewis"
          },
          {
            "id": "d",
            "text": "Rohit Sharma"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which batsman faced the very first delivery in Test cricket, dismissed by Fred Spofforth in Melbourne, 1877?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "William Scotton"
          },
          {
            "id": "b",
            "text": "Charles Bannerman"
          },
          {
            "id": "c",
            "text": "Harry Boyle"
          },
          {
            "id": "d",
            "text": "Ned Gregory"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Who holds the highest strike rate in Women's T20Is, boasting 162.42?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sophie Devine"
          },
          {
            "id": "b",
            "text": "Alyssa Healy"
          },
          {
            "id": "c",
            "text": "Meg Lanning"
          },
          {
            "id": "d",
            "text": "Deandra Dottin"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which spinner claimed the most wickets in a calendar year in Tests, taking 96 wickets in 1968?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bishan Bedi"
          },
          {
            "id": "b",
            "text": "Derek Underwood"
          },
          {
            "id": "c",
            "text": "Richard Hadlee"
          },
          {
            "id": "d",
            "text": "Shane Warne"
          }
        ]
      }
    ]
  },
  {
    "category": "sports",
    "subCategory": "football",
    "quizId": "sports-football",
    "quizName": "Football Quiz",
    "img": "/images/categories/sport.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which European club holds the record for the longest unbeaten run in league football, 142 matches from May 2003 to Oct 2013?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bayern Munich"
          },
          {
            "id": "b",
            "text": "Barcelona"
          },
          {
            "id": "c",
            "text": "Real Madrid"
          },
          {
            "id": "d",
            "text": "Arsenal"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which Brazilian legend holds the record for most goals in FIFA World Cup tournaments (15 goals, 1958-1970)?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Pele"
          },
          {
            "id": "b",
            "text": "Romario"
          },
          {
            "id": "c",
            "text": "Ronaldo"
          },
          {
            "id": "d",
            "text": "Neymar Jr."
          }
        ]
      },
      {
        "id": "q3",
        "question": "Who scored the fastest hat-trick in Premier League history in 2 minutes 30 seconds against Aston Villa in 1999?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Robbie Fowler"
          },
          {
            "id": "b",
            "text": "Alan Shearer"
          },
          {
            "id": "c",
            "text": "Michael Owen"
          },
          {
            "id": "d",
            "text": "Harry Kane"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which goalkeeper kept the most clean sheets in La Liga history (328)?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Jan Oblak"
          },
          {
            "id": "b",
            "text": "Keylor Navas"
          },
          {
            "id": "c",
            "text": "Thibaut Courtois"
          },
          {
            "id": "d",
            "text": "Iker Casillas"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Who recorded the quickest goal in UEFA Champions League history, 10.12 seconds in Sep 2019?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Erling Haaland"
          },
          {
            "id": "b",
            "text": "Luis Suarez"
          },
          {
            "id": "c",
            "text": "Cristiano Ronaldo"
          },
          {
            "id": "d",
            "text": "Roy Keane"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Argentinian holds the record for most assists in Serie A (122 assists)?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Diego Maradona"
          },
          {
            "id": "b",
            "text": "Lionel Messi"
          },
          {
            "id": "c",
            "text": "Paulo Dybala"
          },
          {
            "id": "d",
            "text": "Juan Román Riquelme"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which midfield general collected the most titles in English football (42 trophies)?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ryan Giggs"
          },
          {
            "id": "b",
            "text": "Patrice Evra"
          },
          {
            "id": "c",
            "text": "Paul Scholes"
          },
          {
            "id": "d",
            "text": "David Beckham"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Who finished as top scorer in the inaugural UEFA Nations League with 6 goals for Portugal?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Cristiano Ronaldo"
          },
          {
            "id": "b",
            "text": "Robert Lewandowski"
          },
          {
            "id": "c",
            "text": "Memphis Depay"
          },
          {
            "id": "d",
            "text": "Harry Kane"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which defender holds the record for most Bundesliga appearances, 564 for Werder Bremen (1999-2018)?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Per Mertesacker"
          },
          {
            "id": "b",
            "text": "Mats Hummels"
          },
          {
            "id": "c",
            "text": "Holger Badstuber"
          },
          {
            "id": "d",
            "text": "Bastian Schweinsteiger"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which striker achieved 10 consecutive goal involvements for Bayern Munich in 2020-21?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Robert Lewandowski"
          },
          {
            "id": "b",
            "text": "Serge Gnabry"
          },
          {
            "id": "c",
            "text": "Thomas Muller"
          },
          {
            "id": "d",
            "text": "Leroy Sane"
          }
        ]
      }
    ]
  },
  {
    "category": "sports",
    "subCategory": "olympics",
    "quizId": "sports-olympics",
    "quizName": "Olympics Quiz",
    "img": "/images/categories/sport.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Who clinched India's first individual Olympic medal, silver in wrestling at the 1952 Helsinki Olympics?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Milkha Singh"
          },
          {
            "id": "b",
            "text": "Dhyan Chand"
          },
          {
            "id": "c",
            "text": "Khashaba Dadasaheb Jadhav"
          },
          {
            "id": "d",
            "text": "Pt. Ramnarayan Gupta"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Norman Pritchard represented India in Athletics at the 1900 Paris Olympics. Which events did he finish 2nd in?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Long jump and triple jump"
          },
          {
            "id": "b",
            "text": "100 meters and 200 meters"
          },
          {
            "id": "c",
            "text": "High jump and pole vault"
          },
          {
            "id": "d",
            "text": "1500 meters and marathon"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Who served as India's flag bearer at the Opening Ceremony of the 2016 Rio Olympics?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "MC Mary Kom"
          },
          {
            "id": "b",
            "text": "Sakshi Malik"
          },
          {
            "id": "c",
            "text": "Dipa Karmakar"
          },
          {
            "id": "d",
            "text": "Abhinav Bindra"
          }
        ]
      },
      {
        "id": "q4",
        "question": "In which sport did Leander Paes secure India's first individual Olympic bronze medal in 1996 Atlanta Games?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Table tennis singles"
          },
          {
            "id": "b",
            "text": "Tennis singles"
          },
          {
            "id": "c",
            "text": "Badminton singles"
          },
          {
            "id": "d",
            "text": "Boxing welterweight"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Name the Indian archer who qualified for Tokyo 2020 Olympics, breaking into top 56 rankings.",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Atanu Das"
          },
          {
            "id": "b",
            "text": "Pravin Jadhav"
          },
          {
            "id": "c",
            "text": "Taruwar Kohli"
          },
          {
            "id": "d",
            "text": "Deepika Kumari"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which weightlifter from Kerala became the first Indian woman to claim Commonwealth Games gold in 2018?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Vinesh Phogat"
          },
          {
            "id": "b",
            "text": "Mirabai Chanu"
          },
          {
            "id": "c",
            "text": "Sakshi Malik"
          },
          {
            "id": "d",
            "text": "Pooja Dhanda"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Who won India's maiden Asian Games gold medal in golf at 1982 New Delhi Asiad?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Jeev Milkha Singh"
          },
          {
            "id": "b",
            "text": "Ali Sher"
          },
          {
            "id": "c",
            "text": "Shiv Kapoor"
          },
          {
            "id": "d",
            "text": "Gaganjeet Bhullar"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which athlete placed fourth in Men's Long Jump at London 2012 Olympics?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Suresh Babu"
          },
          {
            "id": "b",
            "text": "Renaud Lavillenie"
          },
          {
            "id": "c",
            "text": "Milorad Cavic"
          },
          {
            "id": "d",
            "text": "Anju Bobby George"
          }
        ]
      },
      {
        "id": "q9",
        "question": "At age 13, which table tennis prodigy qualified for Tokyo 2020 Olympics?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Archana Girish Kamath"
          },
          {
            "id": "b",
            "text": "Manika Batra"
          },
          {
            "id": "c",
            "text": "Sreeja Akula"
          },
          {
            "id": "d",
            "text": "Manushree Patil"
          }
        ]
      }
    ]
  },
  {
    "category": "sports",
    "subCategory": "IPL",
    "quizId": "sports-ipl",
    "quizName": "IPL Quiz",
    "img": "/images/categories/sport.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which team won the inaugural IPL tournament in 2008 under Adam Gilchrist's captaincy?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mumbai Indians"
          },
          {
            "id": "b",
            "text": "Chennai Super Kings"
          },
          {
            "id": "c",
            "text": "Kolkata Knight Riders"
          },
          {
            "id": "d",
            "text": "Rajasthan Royals"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Who holds the record for the fastest century in IPL (100 off 35 balls in Apr 2021)?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Andre Russell"
          },
          {
            "id": "b",
            "text": "Hardik Pandya"
          },
          {
            "id": "c",
            "text": "Chris Gayle"
          },
          {
            "id": "d",
            "text": "KL Rahul"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Who was the MVP of IPL's inaugural season (616 runs, 17 wickets)?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Shane Watson"
          },
          {
            "id": "b",
            "text": "Sanath Jayasuriya"
          },
          {
            "id": "c",
            "text": "Mahendra Singh Dhoni"
          },
          {
            "id": "d",
            "text": "Shaun Marsh"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Who won the Orange Cap in IPL 2021 with 803 runs?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "KL Rahul"
          },
          {
            "id": "b",
            "text": "David Warner"
          },
          {
            "id": "c",
            "text": "Ruturaj Gaikwad"
          },
          {
            "id": "d",
            "text": "Shikhar Dhawan"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Who leads the Purple Cap chart in IPL history with 170 wickets?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bhuvneshwar Kumar"
          },
          {
            "id": "b",
            "text": "Lasith Malinga"
          },
          {
            "id": "c",
            "text": "Dwyane Bravo"
          },
          {
            "id": "d",
            "text": "Amit Mishra"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which uncapped Indian player was bought for INR 6.2 crores at IPL 2021 auction by RCB?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Devdutt Padikkal"
          },
          {
            "id": "b",
            "text": "Shreyas Iyer"
          },
          {
            "id": "c",
            "text": "Harshal Patel"
          },
          {
            "id": "d",
            "text": "Ravi Ashwin"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which team appeared in most IPL finals, winning twice but losing three times?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mumbai Indians"
          },
          {
            "id": "b",
            "text": "Chennai Super Kings"
          },
          {
            "id": "c",
            "text": "Kolkata Knight Riders"
          },
          {
            "id": "d",
            "text": "Royal Challengers Bangalore"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which overseas player was Sunrisers Hyderabad's vice-captain in IPL 2016?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ben Cutting"
          },
          {
            "id": "b",
            "text": "Moises Henriques"
          },
          {
            "id": "c",
            "text": "David Warner"
          },
          {
            "id": "d",
            "text": "Eoin Morgan"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Who captained Deccan Chargers to 2009 CLT20 victory over New South Wales Blues?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Adam Gilchrist"
          },
          {
            "id": "b",
            "text": "Kevin Pietersen"
          },
          {
            "id": "c",
            "text": "Andrew Symonds"
          },
          {
            "id": "d",
            "text": "Rohit Sharma"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which Indian batter hit most fours in a single IPL innings (17 boundaries in 2015 vs KKR)?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Virat Kohli"
          },
          {
            "id": "b",
            "text": "Chris Lynn"
          },
          {
            "id": "c",
            "text": "Chris Gayle"
          },
          {
            "id": "d",
            "text": "Shikhar Dhawan"
          }
        ]
      }
    ]
  },
  {
    "category": "sports",
    "subCategory": "ICC world cup",
    "quizId": "sports-icc-worldcup",
    "quizName": "ICC World Cup Quiz",
    "img": "/images/categories/sport.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which team won the first-ever Cricket World Cup in 1975, defeating Australia by 4 wickets at Lord's?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "England"
          },
          {
            "id": "b",
            "text": "West Indies"
          },
          {
            "id": "c",
            "text": "Australia"
          },
          {
            "id": "d",
            "text": "India"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Who was Man of the Match in the 1983 World Cup Final (India vs West Indies)?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mohinder Amarnath"
          },
          {
            "id": "b",
            "text": "Kapil Dev"
          },
          {
            "id": "c",
            "text": "Kirti Azad"
          },
          {
            "id": "d",
            "text": "Syed Kirmani"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which Sri Lankan took most wickets in a single World Cup, 26 in 1996?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mutthaiah Muralitharan"
          },
          {
            "id": "b",
            "text": "Sanath Jayasurya"
          },
          {
            "id": "c",
            "text": "Chaminda Vaas"
          },
          {
            "id": "d",
            "text": "Aravinda de Silva"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Who holds the highest individual score in World Cup history, 237* vs Kenya in 1999?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sachin Tendulkar"
          },
          {
            "id": "b",
            "text": "Glenn Maxwell"
          },
          {
            "id": "c",
            "text": "Martin Guptill"
          },
          {
            "id": "d",
            "text": "Sehwag Virender"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which Pakistani bowler recorded best bowling figures in a World Cup, 7/15 vs Kenya in 1996?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Wasim Akram"
          },
          {
            "id": "b",
            "text": "Waqar Younis"
          },
          {
            "id": "c",
            "text": "Shoaib Akhtar"
          },
          {
            "id": "d",
            "text": "Shabbir Ahmed"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Australian bowler demolished Brian Lara's stumps in 2007 World Cup semis?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Glenn McGrath"
          },
          {
            "id": "b",
            "text": "Brett Lee"
          },
          {
            "id": "c",
            "text": "Jason Gillespie"
          },
          {
            "id": "d",
            "text": "Mitchell Johnson"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Who was Player of the Series in 2011 World Cup, guiding India to victory?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sachin Tendulkar"
          },
          {
            "id": "b",
            "text": "Yuvraj Singh"
          },
          {
            "id": "c",
            "text": "Gautam Gambhir"
          },
          {
            "id": "d",
            "text": "Virat Kohli"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which Kiwi scored the fastest World Cup century, 100 off 50 balls vs Bangladesh in 2015?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Corey Anderson"
          },
          {
            "id": "b",
            "text": "Colin Munro"
          },
          {
            "id": "c",
            "text": "Martin Guptill"
          },
          {
            "id": "d",
            "text": "Brendon McCullum"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Who previously held record for most sixes in a single ODI innings (16) before Eoin Morgan's 17 in 2019?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "AB de Villiers"
          },
          {
            "id": "b",
            "text": "Chris Gayle"
          },
          {
            "id": "c",
            "text": "Rohit Sharma"
          },
          {
            "id": "d",
            "text": "Shahid Afridi"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which batsman scored the most runs in World Cup history (2,278 runs, 1992-2015)?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sachin Tendulkar"
          },
          {
            "id": "b",
            "text": "Brian Lara"
          },
          {
            "id": "c",
            "text": "Ricky Ponting"
          },
          {
            "id": "d",
            "text": "Rohit Sharma"
          }
        ]
      }
    ]
  },
  {
    "category": "world",
    "subCategory": "famous landmark",
    "quizId": "world-landmark",
    "quizName": "Famous Landmarks Quiz",
    "img": "/images/categories/world.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Located in France, which iconic tower serves as a symbol of Paris and attracts millions of tourists annually?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Eiffel Tower"
          },
          {
            "id": "b",
            "text": "Statue of Liberty"
          },
          {
            "id": "c",
            "text": "London Eye"
          },
          {
            "id": "d",
            "text": "Tower Bridge"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which Paris cathedral suffered extensive fire damage in April 2019?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Notre-Dame Cathedral"
          },
          {
            "id": "b",
            "text": "Saint Peter's Basilica"
          },
          {
            "id": "c",
            "text": "Chartres Cathedral"
          },
          {
            "id": "d",
            "text": "Amiens Cathedral"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which grand monument dedicated to Queen Victoria stands near Buckingham Palace in London?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Marble Arch"
          },
          {
            "id": "b",
            "text": "Victoria Memorial"
          },
          {
            "id": "c",
            "text": "Piccadilly Circus"
          },
          {
            "id": "d",
            "text": "Trafalgar Square"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which ancient Roman structures flank Rome's historic city center?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Colosseum and Forum Romanum"
          },
          {
            "id": "b",
            "text": "Palatine Hill and Castel Sant'Angelo"
          },
          {
            "id": "c",
            "text": "Pantheon and Trevi Fountain"
          },
          {
            "id": "d",
            "text": "Spanish Steps and Piazza Venezia"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which fortified citadel lies next to Jerusalem's Old City?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Alhambra"
          },
          {
            "id": "b",
            "text": "Mont Saint Michel"
          },
          {
            "id": "c",
            "text": "Castello Sforzesco"
          },
          {
            "id": "d",
            "text": "Tower of David"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which royal palace west of Madrid was established in 1575?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Alhambra"
          },
          {
            "id": "b",
            "text": "Versailles"
          },
          {
            "id": "c",
            "text": "Schönbrunn Palace"
          },
          {
            "id": "d",
            "text": "El Escorial"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which bridge spans the Bosporus Strait in Istanbul, connecting Europe and Asia?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Golden Gate Bridge"
          },
          {
            "id": "b",
            "text": "Millau Viaduct"
          },
          {
            "id": "c",
            "text": "Bosphorus Bridge"
          },
          {
            "id": "d",
            "text": "Brooklyn Bridge"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which Singapore hotel has the world's largest rooftop infinity pool?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Marina Bay Sands"
          },
          {
            "id": "b",
            "text": "Burj Al Arab"
          },
          {
            "id": "c",
            "text": "Hotel Atlantis The Palm"
          },
          {
            "id": "d",
            "text": "The Venetian Macao"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which temple complex in Bagan, Myanmar, was built around 1450 AD?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bagan Temple Complex"
          },
          {
            "id": "b",
            "text": "Angkor Wat"
          },
          {
            "id": "c",
            "text": "Borobudur"
          },
          {
            "id": "d",
            "text": "Prambanan Temple Compounds"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which architectural wonder dominates Sydney Harbour?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sydney Opera House"
          },
          {
            "id": "b",
            "text": "Parliament House"
          },
          {
            "id": "c",
            "text": "Sydney Harbour Bridge"
          },
          {
            "id": "d",
            "text": "Luna Park Sydney"
          }
        ]
      }
    ]
  },
  {
    "category": "world",
    "subCategory": "flags and capitals",
    "quizId": "world-flags-capitals",
    "quizName": "Flags & Capitals Quiz",
    "img": "/images/categories/world.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which country's flag displays a golden eagle clutching a sun disk?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Egypt"
          },
          {
            "id": "b",
            "text": "Argentina"
          },
          {
            "id": "c",
            "text": "Mexico"
          },
          {
            "id": "d",
            "text": "Poland"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What is the capital of Switzerland?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Geneva"
          },
          {
            "id": "b",
            "text": "Bern"
          },
          {
            "id": "c",
            "text": "Basel"
          },
          {
            "id": "d",
            "text": "Zürich"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which Central American country has a phoenix on its flag?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Guatemala"
          },
          {
            "id": "b",
            "text": "Costa Rica"
          },
          {
            "id": "c",
            "text": "Panama"
          },
          {
            "id": "d",
            "text": "Honduras"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which Caribbean country's flag is tricolor?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Green"
          },
          {
            "id": "b",
            "text": "White"
          },
          {
            "id": "c",
            "text": "Yellow"
          },
          {
            "id": "d",
            "text": "Tricolor"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which statement is correct about Ottawa and Toronto?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ottawa has fewer inhabitants than Toronto."
          },
          {
            "id": "b",
            "text": "Ottawa has a greater population than Toronto."
          },
          {
            "id": "c",
            "text": "Both cities share equal populations."
          },
          {
            "id": "d",
            "text": ""
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Southeast Asian country's flag has red, white, blue, white, red horizontal bands with a yellow/black crest?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Thailand"
          },
          {
            "id": "b",
            "text": "Myanmar"
          },
          {
            "id": "c",
            "text": "Malaysia"
          },
          {
            "id": "d",
            "text": "Indonesia"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which country is the odd one out: France, Japan, Norway, Sweden?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "France"
          },
          {
            "id": "b",
            "text": "Japan"
          },
          {
            "id": "c",
            "text": "Norway"
          },
          {
            "id": "d",
            "text": "Sweden"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which African country's flag reflects Marxist-Leninist roots (green, yellow, red separated by black lines)?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ethiopia"
          },
          {
            "id": "b",
            "text": "Somalia"
          },
          {
            "id": "c",
            "text": "Mozambique"
          },
          {
            "id": "d",
            "text": "Eritrea"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which European principality bordering France is ruled by Prince Albert II?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Monaco"
          },
          {
            "id": "b",
            "text": "Luxembourg"
          },
          {
            "id": "c",
            "text": "Liechtenstein"
          },
          {
            "id": "d",
            "text": "Andorra"
          }
        ]
      },
      {
        "id": "q10",
        "question": "What is the capital of Austria?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Berlin"
          },
          {
            "id": "b",
            "text": "Vienna"
          },
          {
            "id": "c",
            "text": "Prague"
          },
          {
            "id": "d",
            "text": "Bratislava"
          }
        ]
      }
    ]
  },
  {
    "category": "world",
    "subCategory": "currencies",
    "quizId": "world-currencies",
    "quizName": "Currencies Quiz",
    "img": "/images/categories/world.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which European country uses the Euro and has no official sovereign currency?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Denmark"
          },
          {
            "id": "b",
            "text": "Switzerland"
          },
          {
            "id": "c",
            "text": "Finland"
          },
          {
            "id": "d",
            "text": "Sweden"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What is the currency of Turkey?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Turkish Krone"
          },
          {
            "id": "b",
            "text": "Turkish Mark"
          },
          {
            "id": "c",
            "text": "Turkish Ruble"
          },
          {
            "id": "d",
            "text": "Turkish Lira"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which country uses the Mexican Peso instead of its own currency?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Guatemala"
          },
          {
            "id": "b",
            "text": "Belize"
          },
          {
            "id": "c",
            "text": "El Salvador"
          },
          {
            "id": "d",
            "text": "Costa Rica"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which Middle Eastern country uses the Saudi Riyal as its main currency?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Qatar"
          },
          {
            "id": "b",
            "text": "Saudi Arabia"
          },
          {
            "id": "c",
            "text": "Oman"
          },
          {
            "id": "d",
            "text": "United Arab Emirates"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which country uses the Singapore Dollar for trade?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Thailand"
          },
          {
            "id": "b",
            "text": "Malaysia"
          },
          {
            "id": "c",
            "text": "Indonesia"
          },
          {
            "id": "d",
            "text": "Singapore"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Pacific Island uses the Australian Dollar without issuing its own currency?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Tonga"
          },
          {
            "id": "b",
            "text": "Micronesia"
          },
          {
            "id": "c",
            "text": "Palau"
          },
          {
            "id": "d",
            "text": "Kiribati"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which African country uses the Namibian Dollar, pegged to the South African Rand?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Botswana"
          },
          {
            "id": "b",
            "text": "Lesotho"
          },
          {
            "id": "c",
            "text": "Swaziland"
          },
          {
            "id": "d",
            "text": "Namibia"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What is the official currency of Russia?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Russian Ruble"
          },
          {
            "id": "b",
            "text": "Russian Krone"
          },
          {
            "id": "c",
            "text": "Russian Mark"
          },
          {
            "id": "d",
            "text": "Russian Pound"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Determine the odd one out among these currencies: Swiss Franc, Czech Koruna, Slovak Koruna, Slovenian Tolar.",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Swiss Franc"
          },
          {
            "id": "b",
            "text": "Czech Koruna"
          },
          {
            "id": "c",
            "text": "Slovak Koruna"
          },
          {
            "id": "d",
            "text": "Slovenian Tolar"
          }
        ]
      }
    ]
  },
  {
    "category": "world",
    "subCategory": "religions",
    "quizId": "world-religions",
    "quizName": "Religions Quiz",
    "img": "/images/categories/world.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which monotheistic faith originated in the Arabian Peninsula?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Christianity"
          },
          {
            "id": "b",
            "text": "Islam"
          },
          {
            "id": "c",
            "text": "Hinduism"
          },
          {
            "id": "d",
            "text": "Judaism"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which polytheistic belief system reveres many gods and goddesses of nature?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Baha'i Faith"
          },
          {
            "id": "b",
            "text": "Confucianism"
          },
          {
            "id": "c",
            "text": "Hinduism"
          },
          {
            "id": "d",
            "text": "Daoism"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which religion began around the 6th century BC with Siddhartha Gautama?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Buddhism"
          },
          {
            "id": "b",
            "text": "Jainism"
          },
          {
            "id": "c",
            "text": "Sikhism"
          },
          {
            "id": "d",
            "text": "Zoroastrianism"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which Abrahamic faith is the parent of Judaism?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Christianity"
          },
          {
            "id": "b",
            "text": "Islam"
          },
          {
            "id": "c",
            "text": "Samaritanism"
          },
          {
            "id": "d",
            "text": "Baháʼí"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which faith originated in 19th century Punjab combining Islamic mysticism and Sikh traditions?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sikhism"
          },
          {
            "id": "b",
            "text": "Ahmadiyya Islam"
          },
          {
            "id": "c",
            "text": "Ravidassia Religion"
          },
          {
            "id": "d",
            "text": "Tenrikyo"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which doctrine honors spirits in nature, ancestors, and sacred places?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Animism"
          },
          {
            "id": "b",
            "text": "Shintoism"
          },
          {
            "id": "c",
            "text": "Candomblé"
          },
          {
            "id": "d",
            "text": "Voudou"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which ancient Persian dualistic faith teaches good thoughts, words, and deeds?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Zoroastrianism"
          },
          {
            "id": "b",
            "text": "Manicheanism"
          },
          {
            "id": "c",
            "text": "Mandeanism"
          },
          {
            "id": "d",
            "text": "Mitraism"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which religion founded by Joseph Smith Jr. claims revelation through the Book of Mormon?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mormonism"
          },
          {
            "id": "b",
            "text": "Jehovah's Witnesses"
          },
          {
            "id": "c",
            "text": "Christian Science"
          },
          {
            "id": "d",
            "text": "Unitarian Universalism"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which Abrahamic faith derives from Christianity and accepts the Quran as holy text?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Baháʼí"
          },
          {
            "id": "b",
            "text": "Islam"
          },
          {
            "id": "c",
            "text": "Rastafari"
          },
          {
            "id": "d",
            "text": "Ibadi"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Identify the odd one out: Confucianism, Legalism, Taoism, Huangdi Shuo.",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Confucianism"
          },
          {
            "id": "b",
            "text": "Legalism"
          },
          {
            "id": "c",
            "text": "Taoism"
          },
          {
            "id": "d",
            "text": "Huangdi Shuo"
          }
        ]
      }
    ]
  },
  {
    "category": "world",
    "subCategory": "famous inventions",
    "quizId": "world-famous-inventions",
    "quizName": "Famous Inventions Quiz",
    "img": "/images/categories/world.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which Scottish scientist and inventor devised the steam engine?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "James Watt"
          },
          {
            "id": "b",
            "text": "Alexander Graham Bell"
          },
          {
            "id": "c",
            "text": "Benjamin Franklin"
          },
          {
            "id": "d",
            "text": "Thomas Edison"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Who patented the telegraph enabling rapid long-distance communication?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Samuel Morse"
          },
          {
            "id": "b",
            "text": "Guglielmo Marconi"
          },
          {
            "id": "c",
            "text": "Nikola Tesla"
          },
          {
            "id": "d",
            "text": "Jules Verne"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Who constructed the Model T Ford, democratizing access to cars?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Henry Ford"
          },
          {
            "id": "b",
            "text": "André Citroën"
          },
          {
            "id": "c",
            "text": "Karl Benz"
          },
          {
            "id": "d",
            "text": "Soichiro Honda"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Whose discovery of penicillin transformed healthcare?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Alexander Fleming"
          },
          {
            "id": "b",
            "text": "Louis Pasteur"
          },
          {
            "id": "c",
            "text": "Jonas Salk"
          },
          {
            "id": "d",
            "text": "Edward Jenner"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Who designed the DC-3 aircraft, boosting commercial flight popularity?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Donald Douglas"
          },
          {
            "id": "b",
            "text": "Juan Trippe"
          },
          {
            "id": "c",
            "text": "Amelia Earhart"
          },
          {
            "id": "d",
            "text": "Wiley Post"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Serbian-American inventor developed incandescent bulbs and practical electric applications?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Nikola Tesla"
          },
          {
            "id": "b",
            "text": "Thomas Edison"
          },
          {
            "id": "c",
            "text": "George Westinghouse"
          },
          {
            "id": "d",
            "text": "Alexander Graham Bell"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Whose invention of the telephone changed human interaction permanently?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Alexander Graham Bell"
          },
          {
            "id": "b",
            "text": "Elisha Gray"
          },
          {
            "id": "c",
            "text": "Antonio Meucci"
          },
          {
            "id": "d",
            "text": "Philip Reis"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which Austrian neurologist introduced psychoanalysis to the world?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sigmund Freud"
          },
          {
            "id": "b",
            "text": "Carl Jung"
          },
          {
            "id": "c",
            "text": "Alfred Adler"
          },
          {
            "id": "d",
            "text": "Viktor Frankl"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Who created the first programmable electronic digital computer?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "John Atanasoff and Clifford Berry"
          },
          {
            "id": "b",
            "text": "Alan Turing"
          },
          {
            "id": "c",
            "text": "Konrad Zuse"
          },
          {
            "id": "d",
            "text": "Howard Aiken"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which British mathematician conceptualized universal gravitation and refined calculus?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Stephen Hawking"
          },
          {
            "id": "b",
            "text": "Albert Einstein"
          },
          {
            "id": "c",
            "text": "Isaac Newton"
          },
          {
            "id": "d",
            "text": "Galileo Galilei"
          }
        ]
      }
    ]
  },
  {
    "category": "world",
    "subCategory": "global climate",
    "quizId": "world-global-climate",
    "quizName": "Global Climate Quiz",
    "img": "/images/categories/world.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "By what percent has atmospheric CO2 increased since preindustrial times?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "25%"
          },
          {
            "id": "b",
            "text": "50%"
          },
          {
            "id": "c",
            "text": "100%"
          },
          {
            "id": "d",
            "text": "200%"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Since early 20th century, roughly how many °C has global temperature risen?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "0.5°C"
          },
          {
            "id": "b",
            "text": "1.0°C"
          },
          {
            "id": "c",
            "text": "1.5°C"
          },
          {
            "id": "d",
            "text": "2.0°C"
          }
        ]
      },
      {
        "id": "q3",
        "question": "By how many mm has global mean sea level risen since 1900?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "10 mm"
          },
          {
            "id": "b",
            "text": "20 mm"
          },
          {
            "id": "c",
            "text": "30 mm"
          },
          {
            "id": "d",
            "text": "40 mm"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which gas causes ocean acidification when dissolved in seawater?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Carbon dioxide (CO2)"
          },
          {
            "id": "b",
            "text": "Nitrous oxide (N2O)"
          },
          {
            "id": "c",
            "text": "Sulfur hexafluoride (SF6)"
          },
          {
            "id": "d",
            "text": "Methane (CH4)"
          }
        ]
      },
      {
        "id": "q5",
        "question": "What fraction of current warming is due to human activities?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "20%"
          },
          {
            "id": "b",
            "text": "50%"
          },
          {
            "id": "c",
            "text": "75%"
          },
          {
            "id": "d",
            "text": "95%"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which phenomenon traps heat near Earth's surface, amplifying the greenhouse effect?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Global dimming"
          },
          {
            "id": "b",
            "text": "Albedo effect"
          },
          {
            "id": "c",
            "text": "Heat island formation"
          },
          {
            "id": "d",
            "text": "Radiative forcing"
          }
        ]
      },
      {
        "id": "q7",
        "question": "When did nations agree to limit global warming to well below 2°C, aiming for 1.5°C?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "2009 (Copenhagen Summit)"
          },
          {
            "id": "b",
            "text": "2010 (Cancún Agreements)"
          },
          {
            "id": "c",
            "text": "2011 (Durban Platform)"
          },
          {
            "id": "d",
            "text": "2015 (Paris Agreement)"
          }
        ]
      },
      {
        "id": "q8",
        "question": "By what percent must emissions be reduced by 2050 to likely limit warming to 1.5°C?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "40%"
          },
          {
            "id": "b",
            "text": "60%"
          },
          {
            "id": "c",
            "text": "80%"
          },
          {
            "id": "d",
            "text": "100%"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Name a renewable energy source that can replace fossil fuels.",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Nuclear fusion"
          },
          {
            "id": "b",
            "text": "Hydroelectric power"
          },
          {
            "id": "c",
            "text": "Biomass"
          },
          {
            "id": "d",
            "text": "Geothermal energy"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Provide an example of negative emissions technologies (NETs).",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Afforestation and reforestation"
          },
          {
            "id": "b",
            "text": "Carbon capture and storage (CCS)"
          },
          {
            "id": "c",
            "text": "Enhanced weathering"
          },
          {
            "id": "d",
            "text": "Direct air capture (DAC)"
          }
        ]
      }
    ]
  },
  {
    "category": "history",
    "subCategory": "place",
    "quizId": "history-place",
    "quizName": "Historical Places Quiz",
    "img": "/images/categories/history.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which ancient city near present-day Athens is considered Europe’s oldest capital?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mycenae"
          },
          {
            "id": "b",
            "text": "Corinth"
          },
          {
            "id": "c",
            "text": "Delphi"
          },
          {
            "id": "d",
            "text": "Athens"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which modern European country houses the Stonehenge monument?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "England"
          },
          {
            "id": "b",
            "text": "Scotland"
          },
          {
            "id": "c",
            "text": "Ireland"
          },
          {
            "id": "d",
            "text": "Wales"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Identify the UNESCO World Heritage Site where Genghis Khan was buried?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Karakorum"
          },
          {
            "id": "b",
            "text": "Erdenezuu Monastery"
          },
          {
            "id": "c",
            "text": "Great Wall of China"
          },
          {
            "id": "d",
            "text": "Valley of Khans"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Where did Christopher Columbus land during his 1492 expedition?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Florida"
          },
          {
            "id": "b",
            "text": "Caribbean Islands"
          },
          {
            "id": "c",
            "text": "Central America"
          },
          {
            "id": "d",
            "text": "South America"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which African desert contains remains of several lost cities along its southern edge?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sahara Desert"
          },
          {
            "id": "b",
            "text": "Kalahari Desert"
          },
          {
            "id": "c",
            "text": "Namib Desert"
          },
          {
            "id": "d",
            "text": "Libyan Desert"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Name the largest pyramid complex ever constructed, northwest of Memphis, Egypt.",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Pyramids of Giza"
          },
          {
            "id": "b",
            "text": "Step Pyramid Complex of Saqqara"
          },
          {
            "id": "c",
            "text": "Pyramid of Meidum"
          },
          {
            "id": "d",
            "text": "Red Pyramid"
          }
        ]
      },
      {
        "id": "q7",
        "question": "What Asian island holds Borobudur Temple, the world's largest Buddhist temple?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Java"
          },
          {
            "id": "b",
            "text": "Sumatra"
          },
          {
            "id": "c",
            "text": "Bali"
          },
          {
            "id": "d",
            "text": "Lombok"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which South Pacific island contains the Moai statues built by the Rapa Nui people?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Easter Island"
          },
          {
            "id": "b",
            "text": "Palau"
          },
          {
            "id": "c",
            "text": "Guam"
          },
          {
            "id": "d",
            "text": "Yap"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Name the historic district in New York City with narrow cobblestone streets surrounded by skyscrapers.",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Greenwich Village"
          },
          {
            "id": "b",
            "text": "Lower Manhattan"
          },
          {
            "id": "c",
            "text": "SoHo"
          },
          {
            "id": "d",
            "text": "Financial District"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which North American city boasts La Alameda Central, Mexico's oldest public park?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Mexico City"
          },
          {
            "id": "b",
            "text": "Monterrey"
          },
          {
            "id": "c",
            "text": "Puebla"
          },
          {
            "id": "d",
            "text": "Querétaro"
          }
        ]
      }
    ]
  },
  {
    "category": "history",
    "subCategory": "war",
    "quizId": "history-war",
    "quizName": "Wars and Battles Quiz",
    "img": "/images/categories/history.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which world conflict lasted from 1914 to 1918?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "World War Zero"
          },
          {
            "id": "b",
            "text": "World War II"
          },
          {
            "id": "c",
            "text": "World War I"
          },
          {
            "id": "d",
            "text": "The Cold War"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What major event led to Japan's unconditional surrender in WWII?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Normandy Invasion"
          },
          {
            "id": "b",
            "text": "Manhattan Project"
          },
          {
            "id": "c",
            "text": "Battle of Stalingrad"
          },
          {
            "id": "d",
            "text": "Operation Downfall"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which international alliance formed after WWI but dissolved in 1940?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "OTAN (NATO)"
          },
          {
            "id": "b",
            "text": "SEATO"
          },
          {
            "id": "c",
            "text": "League of Nations"
          },
          {
            "id": "d",
            "text": "Warsaw Pact"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Who commanded the Allied forces during the Normandy invasion in 1944?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "George Marshall"
          },
          {
            "id": "b",
            "text": "Dwight Eisenhower"
          },
          {
            "id": "c",
            "text": "Omar Bradley"
          },
          {
            "id": "d",
            "text": "George Patton"
          }
        ]
      },
      {
        "id": "q5",
        "question": "What naval battle occurred off the coast of Cuba in May 1898?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Battle of Manila Bay"
          },
          {
            "id": "b",
            "text": "Battle of Santiago Bay"
          },
          {
            "id": "c",
            "text": "Battle of Guantánamo Bay"
          },
          {
            "id": "d",
            "text": "Battle of Havana Harbor"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which figure served as both President of France and NATO Supreme Commander?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Charles De Gaulle"
          },
          {
            "id": "b",
            "text": "Valéry Giscard d'Estaing"
          },
          {
            "id": "c",
            "text": "Jacques Chirac"
          },
          {
            "id": "d",
            "text": "François Hollande"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which European capital suffered major damage in WWII's Battle of Berlin?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Paris"
          },
          {
            "id": "b",
            "text": "London"
          },
          {
            "id": "c",
            "text": "Berlin"
          },
          {
            "id": "d",
            "text": "Moscow"
          }
        ]
      },
      {
        "id": "q8",
        "question": "What document signed aboard the USS Missouri ended WWII in the Pacific?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "The Yalta Agreement"
          },
          {
            "id": "b",
            "text": "The Atlantic Charter"
          },
          {
            "id": "c",
            "text": "The Potsdam Declaration"
          },
          {
            "id": "d",
            "text": "The Japanese Instrument of Surrender"
          }
        ]
      },
      {
        "id": "q9",
        "question": "What was the codename for the failed July 1944 assassination plot against Hitler?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Operation Valkyrie"
          },
          {
            "id": "b",
            "text": "Operation Long Jump"
          },
          {
            "id": "c",
            "text": "Operation Barbarossa"
          },
          {
            "id": "d",
            "text": "Operation Sea Lion"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Who commanded the Confederate Army of Northern Virginia during the American Civil War?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Ulysses S. Grant"
          },
          {
            "id": "b",
            "text": "William Tecumseh Sherman"
          },
          {
            "id": "c",
            "text": "Robert E. Lee"
          },
          {
            "id": "d",
            "text": "Stonewall Jackson"
          }
        ]
      }
    ]
  },
  {
    "category": "history",
    "subCategory": "civilization",
    "quizId": "history-civilization",
    "quizName": "Ancient Civilizations Quiz",
    "img": "/images/categories/history.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Identify the ancient Indus Valley civilization located mostly along the Indus River and its tributaries?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Harappan"
          },
          {
            "id": "b",
            "text": "Mauryan"
          },
          {
            "id": "c",
            "text": "Gupta"
          },
          {
            "id": "d",
            "text": "Chola"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Chandragupta Maurya's father was a...",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Merchant"
          },
          {
            "id": "b",
            "text": "Warrior chief"
          },
          {
            "id": "c",
            "text": "Priest"
          },
          {
            "id": "d",
            "text": "Tax collector"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which empire established universities at Taxila and Nalanda during the Classical period?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Chandra Gupta II era"
          },
          {
            "id": "b",
            "text": "Asoka reign"
          },
          {
            "id": "c",
            "text": "Golden Age of Harsha"
          },
          {
            "id": "d",
            "text": "Gupta dynasty"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Name the medieval south Indian empire known for building large temples and patronizing arts:",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Marathas"
          },
          {
            "id": "b",
            "text": "Cholas"
          },
          {
            "id": "c",
            "text": "Rajputs"
          },
          {
            "id": "d",
            "text": "Mughals"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Who expanded the Maratha Empire in the late 17th century CE?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Shivaji"
          },
          {
            "id": "b",
            "text": "Rajaram Chhatrapati"
          },
          {
            "id": "c",
            "text": "Madhavrao Ballal"
          },
          {
            "id": "d",
            "text": "Balaji Viswanath"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Identify the Mesopotamian civilization c. 2334–2154 BC near Ur and Uruk:",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sumerians"
          },
          {
            "id": "b",
            "text": "Akkadians"
          },
          {
            "id": "c",
            "text": "Babylonians"
          },
          {
            "id": "d",
            "text": "Assyrians"
          }
        ]
      },
      {
        "id": "q7",
        "question": "New Kingdom period of Egypt is associated with which famous pharaoh?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Old Kingdom – Khufu"
          },
          {
            "id": "b",
            "text": "Middle Kingdom – Amenemhat III"
          },
          {
            "id": "c",
            "text": "New Kingdom – Ramesses II"
          },
          {
            "id": "d",
            "text": "Third Intermediate Period – Piye"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which Greek city-state is considered the birthplace of Western philosophy and democracy?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Corinth"
          },
          {
            "id": "b",
            "text": "Athens"
          },
          {
            "id": "c",
            "text": "Sparta"
          },
          {
            "id": "d",
            "text": "Thebes"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which Roman emperor constructed Hadrian's Wall in Britain?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Augustus Caesar"
          },
          {
            "id": "b",
            "text": "Trajan"
          },
          {
            "id": "c",
            "text": "Marcus Aurelius"
          },
          {
            "id": "d",
            "text": "Constantine the Great"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which Islamic Golden Age civilization centered in Baghdad and Córdoba between 8th–14th centuries AD?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Fatimids"
          },
          {
            "id": "b",
            "text": "Umayyads"
          },
          {
            "id": "c",
            "text": "Abbasids"
          },
          {
            "id": "d",
            "text": "Ottomans"
          }
        ]
      }
    ]
  },
  {
    "category": "history",
    "subCategory": "kingdom",
    "quizId": "history-kingdom",
    "quizName": "Kingdoms of the World Quiz",
    "img": "/images/categories/history.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Identify the earliest urban civilization in South India around the Kaveri river delta:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Pandya"
          },
          {
            "id": "b",
            "text": "Chola"
          },
          {
            "id": "c",
            "text": "Chera"
          },
          {
            "id": "d",
            "text": "Pallava"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Founder of the Chalukya dynasty who ruled parts of southern and central India from 6th–8th century:",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Pulakeshin I"
          },
          {
            "id": "b",
            "text": "Vikramaditya I"
          },
          {
            "id": "c",
            "text": "Mangalesha"
          },
          {
            "id": "d",
            "text": "Kirtivarman I"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Creator of the Kailasa temple at Ellora carved from a single rock:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Raja Raja Chola I"
          },
          {
            "id": "b",
            "text": "Krishna Deva Raya"
          },
          {
            "id": "c",
            "text": "Lakshman Sen"
          },
          {
            "id": "d",
            "text": "Krishna I"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Rajput clan ruling from Delhi with greatest king Prithviraj Chauhan III:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Tomara"
          },
          {
            "id": "b",
            "text": "Chudasama"
          },
          {
            "id": "c",
            "text": "Chauhan"
          },
          {
            "id": "d",
            "text": "Paramara"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Maratha warrior who defeated the British army at Kirkee in 1817:",
        "answer": "e",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Visvasrao Bhonsale"
          },
          {
            "id": "b",
            "text": "Malhar Rao Holkar"
          },
          {
            "id": "c",
            "text": "Bajirao I"
          },
          {
            "id": "d",
            "text": "Shivaji Maharaj"
          },
          {
            "id": "e",
            "text": "Bhausaheb Phanse"
          },
          {
            "id": "f",
            "text": "Shahuji I"
          },
          {
            "id": "g",
            "text": "Sambhaji"
          },
          {
            "id": "h",
            "text": "Shrimant Madhavrao Narayan"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Germanic tribe that invaded the Western Roman Empire causing its fall around 476 AD:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Anglos Saxons"
          },
          {
            "id": "b",
            "text": "Huns"
          },
          {
            "id": "c",
            "text": "Visigoths"
          },
          {
            "id": "d",
            "text": "Vandals"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Titles of Holy Roman Emperor Frederick II (choose two):",
        "answer": [
          "a",
          "c"
        ],
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Stupor mundi (the wonder of the world)"
          },
          {
            "id": "b",
            "text": "Antichrist"
          },
          {
            "id": "c",
            "text": "King of Sicily"
          },
          {
            "id": "d",
            "text": "King of Jerusalem"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Mongol conqueror who established the largest contiguous land empire:",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Timur"
          },
          {
            "id": "b",
            "text": "Tokugawa Ieyasu"
          },
          {
            "id": "c",
            "text": "Genghis Khan"
          },
          {
            "id": "d",
            "text": "Alexander the Great"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Portuguese explorer who claimed Brazil for Portugal in 1500:",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Christopher Columbus"
          },
          {
            "id": "b",
            "text": "Ferdinand Magellan"
          },
          {
            "id": "c",
            "text": "Vasco da Gama"
          },
          {
            "id": "d",
            "text": "Pedro Álvares Cabral"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Ottoman sultan who conquered Constantinople in 1453:",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Osman I"
          },
          {
            "id": "b",
            "text": "Mehmed II"
          },
          {
            "id": "c",
            "text": "Suleiman the Magnificent"
          },
          {
            "id": "d",
            "text": "Selim I"
          }
        ]
      }
    ]
  },
  {
    "category": "history",
    "subCategory": "7 wonders",
    "quizId": "history-7wonders",
    "quizName": "Seven Wonders Quiz",
    "img": "/images/categories/history.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which is the sole survivor among the Seven Wonders of the Ancient World?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Pyramids of Giza"
          },
          {
            "id": "b",
            "text": "Hanging Gardens of Babylon"
          },
          {
            "id": "c",
            "text": "Statue of Zeus"
          },
          {
            "id": "d",
            "text": "Colossus of Rhodes"
          }
        ]
      },
      {
        "id": "q2",
        "question": "On which continent do four of the Seven Wonders reside?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Africa"
          },
          {
            "id": "b",
            "text": "Asia"
          },
          {
            "id": "c",
            "text": "Australia"
          },
          {
            "id": "d",
            "text": "Europe"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which three of the Seven Wonders share proximity to water bodies?",
        "answer": [
          "a",
          "b",
          "c"
        ],
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Hanging Gardens of Babylon"
          },
          {
            "id": "b",
            "text": "Colossus of Rhodes"
          },
          {
            "id": "c",
            "text": "Lighthouse of Alexandria"
          },
          {
            "id": "d",
            "text": "Temple of Artemis at Ephesus"
          },
          {
            "id": "e",
            "text": "Great Pyramid of Giza"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which Wonder sits nearest to the Equator?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Temple of Artemis at Ephesus"
          },
          {
            "id": "b",
            "text": "Pyramids of Giza"
          },
          {
            "id": "c",
            "text": "Colossus of Rhodes"
          },
          {
            "id": "d",
            "text": "Hanging Gardens of Babylon"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which Wonder stands apart, made of stone blocks without clay mortar?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Pyramids of Giza"
          },
          {
            "id": "b",
            "text": "Hanging Gardens of Babylon"
          },
          {
            "id": "c",
            "text": "Statue of Zeus"
          },
          {
            "id": "d",
            "text": "Colossus of Rhodes"
          }
        ]
      },
      {
        "id": "q6",
        "question": "From which continent do all the Seven Wonders originate?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Africa"
          },
          {
            "id": "b",
            "text": "Americas"
          },
          {
            "id": "c",
            "text": "Asia"
          },
          {
            "id": "d",
            "text": "Europe"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which material makes up most of the Great Pyramid of Giza?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Clay bricks"
          },
          {
            "id": "b",
            "text": "Marble"
          },
          {
            "id": "c",
            "text": "Granite"
          },
          {
            "id": "d",
            "text": "Limestone"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Where was the Temple of Artemis located?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Turkey"
          },
          {
            "id": "b",
            "text": "Syria"
          },
          {
            "id": "c",
            "text": "Iran"
          },
          {
            "id": "d",
            "text": "Iraq"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Why is the Colossus of Rhodes considered one of the Seven Wonders even though it no longer exists?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Because it influenced modern engineering"
          },
          {
            "id": "b",
            "text": "Because it had a profound cultural impact"
          },
          {
            "id": "c",
            "text": "Because of its sheer size"
          },
          {
            "id": "d",
            "text": "Because it inspired artists worldwide"
          }
        ]
      },
      {
        "id": "q10",
        "question": "What natural element contributed to the destruction of the Hanging Gardens of Babylon?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Volcanic eruption"
          },
          {
            "id": "b",
            "text": "Earthquake"
          },
          {
            "id": "c",
            "text": "Flood"
          },
          {
            "id": "d",
            "text": "Fire"
          }
        ]
      }
    ]
  },
  {
    "category": "RBX",
    "subCategory": "roblox",
    "quizId": "rbx",
    "quizName": "Robox Quiz",
    "img": "/images/coin.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Who is the Classic Roblox Noob?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Noob",
            "imageUrl": "images/quiz/diamond/Que1_a.webp"
          },
          {
            "id": "b",
            "text": "Bacon Hair",
            "imageUrl": "/images/quiz/diamond/Que1_b.webp"
          },
          {
            "id": "c",
            "text": "Knight",
            "imageUrl": "/images/quiz/diamond/Que1_c.webp"
          },
          {
            "id": "d",
            "text": "Zombie",
            "imageUrl": "/images/quiz/diamond/Que1_d.webp"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which character is known for his brown messy hair?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Preppy",
            "imageUrl": "/images/quiz/diamond/Que2_a.png"
          },
          {
            "id": "b",
            "text": "Softie",
            "imageUrl": "/images/quiz/diamond/Que2_b.webp"
          },
          {
            "id": "c",
            "text": "Rogangster",
            "imageUrl": "/images/quiz/diamond/Que2_c.webp"
          },
          {
            "id": "d",
            "text": "Bacon Hair",
            "imageUrl": "/images/quiz/diamond/Que2_d.webp"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which Roblox character used to join games without an account?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Guest",
            "imageUrl": "/images/quiz/diamond/Que3_a.webp"
          },
          {
            "id": "b",
            "text": "Knight",
            "imageUrl": "/images/quiz/diamond/Que3_b.webp"
          },
          {
            "id": "c",
            "text": "Softie",
            "imageUrl": "/images/quiz/diamond/Que3_c.webp"
          },
          {
            "id": "d",
            "text": "Noob",
            "imageUrl": "/images/quiz/diamond/Que3_d.webp"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which Roblox skin is known for being tall and stylish?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Slender",
            "imageUrl": "/images/quiz/diamond/Que4_a.webp"
          },
          {
            "id": "b",
            "text": "Bacon",
            "imageUrl": "/images/quiz/diamond/Que4_b.webp"
          },
          {
            "id": "c",
            "text": "Zombie",
            "imageUrl": "/images/quiz/diamond/Que4_c.webp"
          },
          {
            "id": "d",
            "text": "Knight",
            "imageUrl": "/images/quiz/diamond/Que4_d.webp"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which is the most common currency used in Roblox games?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Energy",
            "imageUrl": "/images/quiz/diamond/Que5_a.webp"
          },
          {
            "id": "b",
            "text": "Gems",
            "imageUrl": "/images/quiz/diamond/Que5_b.webp"
          },
          {
            "id": "c",
            "text": "Tickets (Tix)",
            "imageUrl": "/images/quiz/diamond/Que5_c.webp"
          },
          {
            "id": "d",
            "text": "Coins",
            "imageUrl": "/images/quiz/diamond/Que5_d.webp"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which skin is known for a cute aesthetic and pastel colors?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Slender",
            "imageUrl": "/images/quiz/diamond/Que6_a.webp"
          },
          {
            "id": "b",
            "text": "Softie",
            "imageUrl": "/images/quiz/diamond/Que6_b.webp"
          },
          {
            "id": "c",
            "text": "Zombie",
            "imageUrl": "/images/quiz/diamond/Que6_c.webp"
          },
          {
            "id": "d",
            "text": "Knight",
            "imageUrl": "/images/quiz/diamond/Que6_d.webp"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which avatar type has a rainbow and cartoon-style appearance?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Slender",
            "imageUrl": "/images/quiz/diamond/Que7_a.webp"
          },
          {
            "id": "b",
            "text": "Cartoony Rainbow",
            "imageUrl": "/images/quiz/diamond/Que7_b.webp"
          },
          {
            "id": "c",
            "text": "Bacon Hair",
            "imageUrl": "/images/quiz/diamond/Que7_c.webp"
          },
          {
            "id": "d",
            "text": "Noob",
            "imageUrl": "/images/quiz/diamond/Que7_d.webp"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which character type is commonly seen in Roblox simulator games as an enemy?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bacon",
            "imageUrl": "/images/quiz/diamond/Que8_a.webp"
          },
          {
            "id": "b",
            "text": "Knight",
            "imageUrl": "/images/quiz/diamond/Que8_b.webp"
          },
          {
            "id": "c",
            "text": "Zombie",
            "imageUrl": "/images/quiz/diamond/Que8_c.webp"
          },
          {
            "id": "d",
            "text": "Softie",
            "imageUrl": "/images/quiz/diamond/Que8_d.webp"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which Roblox tool is used for building and editing in games?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bloxy Cola",
            "imageUrl": "/images/quiz/diamond/Que9_a.webp"
          },
          {
            "id": "b",
            "text": "Builder's Hammer",
            "imageUrl": "/images/quiz/diamond/Que9_b.webp"
          },
          {
            "id": "c",
            "text": "Sword",
            "imageUrl": "/images/quiz/diamond/Que9_c.webp"
          },  
          {
            "id": "d",
            "text": "Ban Hammer",
            "imageUrl": "/images/quiz/diamond/Que9_d.webp"
          }
        ]
      },
      {
        "id": "q10",
        "question": " Which item restores health in many Roblox games?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bomb",
            "imageUrl": "/images/quiz/diamond/Que10_a.webp"
          },
          {
            "id": "b",
            "text": "Sword",
            "imageUrl": "/images/quiz/diamond/Que10_b.webp"
          },
          {
            "id": "c",
            "text": "Bloxy Cola",
            "imageUrl": "/images/quiz/diamond/Que10_c.webp"
          },
          {
            "id": "d",
            "text": "Jetpack",
            "imageUrl": "/images/quiz/diamond/Que10_d.webp"
          }
        ]
      }
    ]
  },
  {
    "category": "RBX",
    "subCategory": "roblox",
    "quizId": "rbx-coin-quiz",
    "quizName": "Robox Coin Quiz",
    "img": "/images/coin.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which coin is most commonly used as the main premium currency in Roblox?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Tix",
            "imageUrl": "/images/quiz/diamond/Que1_a.png"
          },
          {
            "id": "b",
            "text": "RBX Coin",
            "imageUrl": "/images/quiz/diamond/Que1_b.png"
          },
          {
            "id": "c",
            "text": "Gold Token",
            "imageUrl": "/images/quiz/diamond/Que1_c.png"
          },
          {
            "id": "d",
            "text": "CC Coin",
            "imageUrl": "/images/quiz/diamond/Que1_d.png"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which classic Roblox character is often shown collecting RBX coins in games?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Guest",
            "imageUrl": "/images/quiz/diamond/Que2_a.png"
          },
          {
            "id": "b",
            "text": "Noob",
            "imageUrl": "/images/quiz/diamond/Que2_b.png"
          },
          {
            "id": "c",
            "text": "Zombie",
            "imageUrl": "/images/quiz/diamond/Que2_c.png"
          },
          {
            "id": "d",
            "text": "Builderman",
            "imageUrl": "/images/quiz/diamond/Que2_d.png"
          }
        ]
      },
      {
        "id": "q3",
        "question": "What color is the traditional RBX (Robux) coin icon in most games?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Blue",
            "imageUrl": "/images/quiz/diamond/Que3_a.png"
          },
          {
            "id": "b",
            "text": "Red",
            "imageUrl": "/images/quiz/diamond/Que3_b.png"
          },
          {
            "id": "c",
            "text": "Green",
            "imageUrl": "/images/quiz/diamond/Que3_c.png"
          },
          {
            "id": "d",
            "text": "Purple",
            "imageUrl": "/images/quiz/diamond/Que3_d.png"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which Roblox outfit is commonly unlocked after collecting enough RBX coins?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Classic Noob Outfit",
            "imageUrl": "/images/quiz/diamond/Que4_a.png"
          },
          {
            "id": "b",
            "text": "Invisible Suit",
            "imageUrl": "/images/quiz/diamond/Que4_b.png"
          },
          {
            "id": "c",
            "text": "Admin Shirt",
            "imageUrl": "/images/quiz/diamond/Que4_c.png"
          },
          {
            "id": "d",
            "text": "Guest Uniform",
            "imageUrl": "/images/quiz/diamond/Que4_d.png"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which Roblox game genre most often features RBX coin collection?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Horror Games",
            "imageUrl": "/images/quiz/diamond/Que5_a.png"
          },
          {
            "id": "b",
            "text": "Racing Games",
            "imageUrl": "/images/quiz/diamond/Que5_b.png"
          },
          {
            "id": "c",
            "text": "Simulator Games",
            "imageUrl": "/images/quiz/diamond/Que5_c.png"
          },
          {
            "id": "d",
            "text": "Puzzle Games",
            "imageUrl": "/images/quiz/diamond/Que5_d.png"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Roblox character is often used as a shopkeeper for RBX coin items?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Zombie",
            "imageUrl": "/images/quiz/diamond/Que6_a.png"
          },
          {
            "id": "b",
            "text": "Noob",
            "imageUrl": "/images/quiz/diamond/Que6_b.png"
          },
          {
            "id": "c",
            "text": "Builderman",
            "imageUrl": "/images/quiz/diamond/Que6_c.png"
          },
          {
            "id": "d",
            "text": "Bacon Hair",
            "imageUrl": "/images/quiz/diamond/Que6_d.png"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which RBX Coin type is usually harder to find in a game?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Golden RBX Coin",
            "imageUrl": "/images/quiz/diamond/Que7_a.png"
          },
          {
            "id": "b",
            "text": "Silver Coin",
            "imageUrl": "/images/quiz/diamond/Que7_b.png"
          },
          {
            "id": "c",
            "text": "Small Bronze Coin",
            "imageUrl": "/images/quiz/diamond/Que7_c.png"
          },
          {
            "id": "d",
            "text": "Broken Coin",
            "imageUrl": "/images/quiz/diamond/Que7_d.png"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which skin is commonly unlocked after collecting many RBX Coins?",
        "answer": "a",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Default Noob",
            "imageUrl": "/images/quiz/diamond/Que8_a.png"
          },
          {
            "id": "b",
            "text": "Golden Skin",
            "imageUrl": "/images/quiz/diamond/Que8_b.png"
          },
          {
            "id": "c",
            "text": "Invisible Skin",
            "imageUrl": "/images/quiz/diamond/Que8_c.png"
          },
          {
            "id": "d",
            "text": "Stone Skin",
            "imageUrl": "/images/quiz/diamond/Que8_d.png"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which RBX Coin color often represents a premium or bonus reward?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Brown",
            "imageUrl": "/images/quiz/diamond/Que9_a.png"
          },
          {
            "id": "b",
            "text": "Blue",
            "imageUrl": "/images/quiz/diamond/Que9_b.png"
          },
          {
            "id": "c",
            "text": "Gold",
            "imageUrl": "/images/quiz/diamond/Que9_c.png"
          },
          {
            "id": "d",
            "text": "Green",
            "imageUrl": "/images/quiz/diamond/Que9_d.png"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which RBX Coin is usually awarded as a daily reward?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Bronze Coin",
            "imageUrl": "/images/quiz/diamond/Que10_a.png"
          },
          {
            "id": "b",
            "text": "Silver Coin",
            "imageUrl": "/images/quiz/diamond/Que10_b.png"
          },
          {
            "id": "c",
            "text": "Golden RBX Coin",
            "imageUrl": "/images/quiz/diamond/Que10_c.png"
          },
          {
            "id": "d",
            "text": "Broken Coin",
            "imageUrl": "/images/quiz/diamond/Que10_d.png"
          }
        ]
      }
    ]
  },
  {
    "category": "RBX",
    "subCategory": "roblox",
    "quizId": "ff-skin-quiz",
    "quizName": "FF Skin Quiz",
    "img": "/images/coin.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "Which character in Free Fire is known for the skill “Riptide Rhythm”?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "DJ Alok",
            "imageUrl": "/images/quiz/ffSkin/Que1_a.png"
          },
          {
            "id": "b",
            "text": "K",
            "imageUrl": "/images/quiz/ffSkin/Que1_b.png"
          },
          {
            "id": "c",
            "text": "Skyler",
            "imageUrl": "/images/quiz/ffSkin/Que1_c.png"
          },
          {
            "id": "d",
            "text": "Chrono",
            "imageUrl": "/images/quiz/ffSkin/Que1_d.png"
          }
        ]
      },
      {
        "id": "q2",
        "question": "What is the primary in-game currency used to purchase most skins in Free Fire?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Gold Coins",
            "imageUrl": "/images/quiz/ffSkin/Que2_a.png"
          },
          {
            "id": "b",
            "text": "Diamonds",
            "imageUrl": "/images/quiz/ffSkin/Que2_b.png"
          },
          {
            "id": "c",
            "text": "Tokens",
            "imageUrl": "/images/quiz/ffSkin/Que2_c.png"
          },
          {
            "id": "d",
            "text": "Guild Points",
            "imageUrl": "/images/quiz/ffSkin/Que2_d.png"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which Free Fire character is famous for wearing a futuristic blue shield suit?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Hayato",
            "imageUrl": "/images/quiz/ffSkin/Que3_a.png"
          },
          {
            "id": "b",
            "text": "Chrono",
            "imageUrl": "/images/quiz/ffSkin/Que3_b.png"
          },
          {
            "id": "c",
            "text": "DJ Alok",
            "imageUrl": "/images/quiz/ffSkin/Que3_c.png"
          },
          {
            "id": "d",
            "text": "Wukong",
            "imageUrl": "/images/quiz/ffSkin/Que3_d.png"
          }
        ]
      },
      {
        "id": "q4",
        "question": "Which skin series in Free Fire is themed around fire and flames?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Arctic Blue",
            "imageUrl": "/images/quiz/ffSkin/Que4_a.png"
          },
          {
            "id": "b",
            "text": "Flaming Red",
            "imageUrl": "/images/quiz/ffSkin/Que4_b.png"
          },
          {
            "id": "c",
            "text": "Inferno Rage",
            "imageUrl": "/images/quiz/ffSkin/Que4_c.png"
          },
          {
            "id": "d",
            "text": "Night Clown",
            "imageUrl": "/images/quiz/ffSkin/Que4_d.png"
          }
        ]
      },
      {
        "id": "q5",
        "question": "What item is used to unlock character abilities in Free Fire?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Skill Tokens",
            "imageUrl": "/images/quiz/ffSkin/Que5_a.png"
          },
          {
            "id": "b",
            "text": "Character Fragments",
            "imageUrl": "/images/quiz/ffSkin/Que5_b.png"
          },
          {
            "id": "c",
            "text": "Weapon Crates",
            "imageUrl": "/images/quiz/ffSkin/Que5_c.png"
          },
          {
            "id": "d",
            "text": "Pet Food",
            "imageUrl": "/images/quiz/ffSkin/Que5_d.png"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Free Fire character has the ability “Bushido” that reduces frontal damage?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Jota",
            "imageUrl": "/images/quiz/ffSkin/Que6_a.png"
          },
          {
            "id": "b",
            "text": "Kenta",
            "imageUrl": "/images/quiz/ffSkin/Que6_b.png"
          },
          {
            "id": "c",
            "text": "Hayato",
            "imageUrl": "/images/quiz/ffSkin/Que6_c.png"
          },
          {
            "id": "d",
            "text": "Andrew",
            "imageUrl": "/images/quiz/ffSkin/Que6_d.png"
          }
        ]
      },
      {
        "id": "q7",
        "question": "What is the name of Free Fire’s premium elite membership that gives exclusive skins?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Pro Pass",
            "imageUrl": "/images/quiz/ffSkin/Que7_a.png"
          },
          {
            "id": "b",
            "text": "Elite Bundle",
            "imageUrl": "/images/quiz/ffSkin/Que7_b.png"
          },
          {
            "id": "c",
            "text": "Elite Pass",
            "imageUrl": "/images/quiz/ffSkin/Que7_c.png"
          },
          {
            "id": "d",
            "text": "Diamond Club",
            "imageUrl": "/images/quiz/ffSkin/Que7_d.png"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Which weapon skin category changes both appearance and weapon attributes?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Falco",
            "imageUrl": "/images/quiz/ffSkin/Que8_a.png"
          },
          {
            "id": "b",
            "text": "Mr. Waggor",
            "imageUrl": "/images/quiz/ffSkin/Que8_b.png"
          },
          {
            "id": "c",
            "text": "Beaston",
            "imageUrl": "/images/quiz/ffSkin/Que8_c.png"
          },
          {
            "id": "d",
            "text": "All of the above",
            "imageUrl": "/images/quiz/ffSkin/Que8_d.png"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which weapon skin category changes both appearance and weapon attributes?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Basic Skin",
            "imageUrl": "/images/quiz/ffSkin/Que9_a.png"
          },
          {
            "id": "b",
            "text": "Incubator Skin",
            "imageUrl": "/images/quiz/ffSkin/Que9_b.png"
          },
          {
            "id": "c",
            "text": "Default Skin",
            "imageUrl": "/images/quiz/ffSkin/Que9_c.png"
          },
          {
            "id": "d",
            "text": "Trial Skin",
            "imageUrl": "/images/quiz/ffSkin/Que9_d.png"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which Free Fire bundle is known for its spooky clown-style outfit?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sakura Bundle",
            "imageUrl": "/images/quiz/ffSkin/Que10_a.png"
          },
          {
            "id": "b",
            "text": "Hip Hop Bundle",
            "imageUrl": "/images/quiz/ffSkin/Que10_b.png"
          },
          {
            "id": "c",
            "text": "Night Clown Bundle",
            "imageUrl": "/images/quiz/ffSkin/Que10_c.png"
          },
          {
            "id": "d",
            "text": "Street Boy Bundle",
            "imageUrl": "/images/quiz/ffSkin/Que10_d.png"
          }
        ]
      }
    ]
  },
  {
    "category": "RBX",
    "subCategory": "roblox",
    "quizId": "diamond-quiz",
    "quizName": "Diamond Quiz",
    "img": "/images/coin.png",
    "fees": 100,
    "questions": [
      {
        "id": "q1",
        "question": "What is the premium currency in Free Fire used to buy elite skins and bundles?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Guild Points",
            "imageUrl": "/images/quiz/diamond/Que1_a.png"
          },
          {
            "id": "b",
            "text": "Tokens",
            "imageUrl": "/images/quiz/diamond/Que1_b.png"
          },
          {
            "id": "c",
            "text": "Diamonds",
            "imageUrl": "/images/quiz/diamond/Que1_c.png"
          },
          {
            "id": "d",
            "text": "Coins",
            "imageUrl": "/images/quiz/diamond/Que1_d.png"
          }
        ]
      },
      {
        "id": "q2",
        "question": "Which item can be purchased instantly using Diamonds?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Daily Login Reward",
            "imageUrl": "/images/quiz/diamond/Que2_a.png"
          },
          {
            "id": "b",
            "text": "Elite Pass",
            "imageUrl": "/images/quiz/diamond/Que2_b.png"
          },
          {
            "id": "c",
            "text": "Free Crate",
            "imageUrl": "/images/quiz/diamond/Que2_c.png"
          },
          {
            "id": "d",
            "text": "Guild Badge",
            "imageUrl": "/images/quiz/diamond/Que2_d.png"
          }
        ]
      },
      {
        "id": "q3",
        "question": "Which character is often unlocked directly using Diamonds?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Kelly",
            "imageUrl": "/images/quiz/diamond/Que3_a.png"
          },
          {
            "id": "b",
            "text": "Hayato",
            "imageUrl": "/images/quiz/diamond/Que3_b.png"
          },
          {
            "id": "c",
            "text": "New Event Characters",
            "imageUrl": "/images/quiz/diamond/Que3_c.png"
          },
          {
            "id": "d",
            "text": "Andrew",
            "imageUrl": "/images/quiz/diamond/Que3_d.png"
          }
        ]
      },
      {
        "id": "q4",
        "question": "What color are Diamonds usually shown as in Free Fire?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Gold",
            "imageUrl": "/images/quiz/diamond/Que4_a.png"
          },
          {
            "id": "b",
            "text": "Red",
            "imageUrl": "/images/quiz/diamond/Que4_b.png"
          },
          {
            "id": "c",
            "text": "Blue",
            "imageUrl": "/images/quiz/diamond/Que4_c.png"
          },
          {
            "id": "d",
            "text": "Green",
            "imageUrl": "/images/quiz/diamond/Que4_d.png"
          }
        ]
      },
      {
        "id": "q5",
        "question": "Which of these items usually costs Diamonds instead of Gold?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Basic Weapon",
            "imageUrl": "/images/quiz/diamond/Que5_a.png"
          },
          {
            "id": "b",
            "text": "Character Bundle",
            "imageUrl": "/images/quiz/diamond/Que5_b.png"
          },
          {
            "id": "c",
            "text": "Pet Food",
            "imageUrl": "/images/quiz/diamond/Que5_c.png"
          },
          {
            "id": "d",
            "text": "Free Crate",
            "imageUrl": "/images/quiz/diamond/Que5_d.png"
          }
        ]
      },
      {
        "id": "q6",
        "question": "Which Free Fire skin type is most commonly obtained using Diamonds?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Default Skin",
            "imageUrl": "/images/quiz/diamond/Que6_a.png"
          },
          {
            "id": "b",
            "text": "Rare Bundle Skin",
            "imageUrl": "/images/quiz/diamond/Que6_b.png"
          },
          {
            "id": "c",
            "text": "Trial Outfit",
            "imageUrl": "/images/quiz/diamond/Que6_c.png"
          },
          {
            "id": "d",
            "text": "Practice Skin",
            "imageUrl": "/images/quiz/diamond/Que6_d.png"
          }
        ]
      },
      {
        "id": "q7",
        "question": "Which Free Fire pet can be unlocked using Diamonds?",
        "answer": "d",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Falco",
            "imageUrl": "/images/quiz/diamond/Que7_a.png"
          },
          {
            "id": "b",
            "text": "Ottero",
            "imageUrl": "/images/quiz/diamond/Que7_b.png"
          },
          {
            "id": "c",
            "text": "Mr. Waggor",
            "imageUrl": "/images/quiz/diamond/Que7_c.png"
          },
          {
            "id": "d",
            "text": "All of the above",
            "imageUrl": "/images/quiz/diamond/Que7_d.png"
          }
        ]
      },
      {
        "id": "q8",
        "question": "Diamonds are mainly required to purchase which type of skin?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Default Outfit",
            "imageUrl": "/images/quiz/diamond/Que8_a.png"
          },
          {
            "id": "b",
            "text": "Elite Bundles",
            "imageUrl": "/images/quiz/diamond/Que8_b.png"
          },
          {
            "id": "c",
            "text": "Trial Skins",
            "imageUrl": "/images/quiz/diamond/Que8_c.png"
          },
          {
            "id": "d",
            "text": "Training Skins",
            "imageUrl": "/images/quiz/diamond/Que8_d.png"
          }
        ]
      },
      {
        "id": "q9",
        "question": "Which character skill is associated with the Diamond-exclusive character Chrono?",
        "answer": "b",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Time Turner",
            "imageUrl": "/images/quiz/diamond/Que9_a.png"
          },
          {
            "id": "b",
            "text": "Time Shield",
            "imageUrl": "/images/quiz/diamond/Que9_b.png"
          },
          {
            "id": "c",
            "text": "Time Travel",
            "imageUrl": "/images/quiz/diamond/Que9_c.png"
          },
          {
            "id": "d",
            "text": "Time Control",
            "imageUrl": "/images/quiz/diamond/Que9_d.png"
          }
        ]
      },
      {
        "id": "q10",
        "question": "Which Free Fire bundle is commonly released as a Diamond-only bundle?",
        "answer": "c",
        "winCoins": 100,
        "options": [
          {
            "id": "a",
            "text": "Sakura Bundle",
            "imageUrl": "/images/quiz/diamond/Que10_a.png"
          },
          {
            "id": "b",
            "text": "Hip Hop Bundle",
            "imageUrl": "/images/quiz/diamond/Que10_b.png"
          },
          {
            "id": "c",
            "text": "Event Exclusive Bundle",
            "imageUrl": "/images/quiz/diamond/Que10_c.png"
          },
          {
            "id": "d",
            "text": "Default Bundle",
            "imageUrl": "/images/quiz/diamond/Que10_d.png"
          }
        ]
      }
    ]
  }
];
export default QUIZZES_DATA;
