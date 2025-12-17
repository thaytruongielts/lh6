
import { TestData, QuestionType } from './types';

export const READING_TEXT = {
  title: "Reading Passage: Grace's Town Carnival",
  content: `I = Interviewer, G = Grace
I: What celebrations are there in your town, Grace?
G: Well... there's a big carnival every July. It's really great and lots of people go in it. My brother Richard is always in the big parade - he plays music... he's very good.
I: And what do you do, Grace?
G: I dance in the parade. I'm usually near my two sisters.
I: What do they do?
G: Well, my older sister Emma sings - she's a fantastic singer. And my younger sister Holly gives small presents to all the children in the streets!
I: Presents?
G: Yes, just small things like sweets.
I: And what about your parents? Do they go in the parade?
G: Yes, my dad goes in it - he's got a lion costume and he usually wears that. My mum often makes costumes for the parade, but she doesn't go in it. She watches the parade in the street.
I: And do you like the carnival?
G: Oh yeah. It's my favorite day of the year! It's very noisy, but it's fun.`
};

export const TESTS: TestData[] = [
  {
    id: 1,
    title: "TEST 1",
    sections: [
      {
        title: "I. Read the text and do as direct",
        questions: [
          { id: 1, type: QuestionType.MULTIPLE_CHOICE, questionText: "1. _________ plays music.", options: ["A. Grace", "B. Richard", "C. Emma", "D. Holly"], correctAnswer: "B" },
          { id: 2, type: QuestionType.MULTIPLE_CHOICE, questionText: "2. Dad has got a _________ costume.", options: ["A. dragon", "B. monkey", "C. bird", "D. lion"], correctAnswer: "D" },
          { id: 3, type: QuestionType.TRUE_FALSE, questionText: "3. Mum often makes costumes for the parade.", options: ["True", "False"], correctAnswer: "True" },
          { id: 4, type: QuestionType.TRUE_FALSE, questionText: "4. The carnival is boring.", options: ["True", "False"], correctAnswer: "False" }
        ]
      },
      {
        title: "II. Language Knowledge",
        questions: [
          { id: 5, type: QuestionType.MULTIPLE_CHOICE, questionText: "5. Which word has the underlined part pronounced differently?", options: ["A. relaxes", "B. finishes", "C. toes", "D. boxes"], correctAnswer: "C" },
          { id: 6, type: QuestionType.MULTIPLE_CHOICE, questionText: "6. Which word has the underlined part pronounced differently?", options: ["A. panda", "B. whale", "C. rat", "D. bat"], correctAnswer: "B" },
          { id: 7, type: QuestionType.MULTIPLE_CHOICE, questionText: "7. Which word has a different stress pattern?", options: ["A. science", "B. English", "C. Spanish", "D. explore"], correctAnswer: "D" },
          { id: 8, type: QuestionType.MULTIPLE_CHOICE, questionText: "8. Which word has a different stress pattern?", options: ["A. ostrich", "B. blobfish", "C. unfriendly", "D. crocodile"], correctAnswer: "C" },
          { id: 9, type: QuestionType.MULTIPLE_CHOICE, questionText: "9. The best time to explore Cuc Phuong National Park is the dry _________.", options: ["A. season", "B. colour", "C. temperature", "D. species"], correctAnswer: "A" },
          { id: 10, type: QuestionType.MULTIPLE_CHOICE, questionText: "10. Oasis of the Seas. It _________ Oasis of the Seas.", options: ["A. am", "B. is", "C. are", "D. be"], correctAnswer: "B" },
          { id: 11, type: QuestionType.MULTIPLE_CHOICE, questionText: "11. New York is bigger _________ Washington.", options: ["A. more", "B. most", "C. than", "D. to"], correctAnswer: "C" },
          { id: 12, type: QuestionType.MULTIPLE_CHOICE, questionText: "12. Sunny: Is blobfish really ugly? - Dean: _________", options: ["A. Yes, they are", "B. No, it doesn't", "C. It's in the seas", "D. No, it's interesting"], correctAnswer: "A" },
          { id: 13, type: QuestionType.MULTIPLE_CHOICE, questionText: "13. I'm interested in _________.", options: ["A. skateboard", "B. skateboards", "C. skateboardes", "D. skateboarding"], correctAnswer: "D" },
          { id: 14, type: QuestionType.MULTIPLE_CHOICE, questionText: "14. No, it lives on _________.", options: ["A. country", "B. information", "C. land", "D. mammal"], correctAnswer: "C" }
        ]
      },
      {
        title: "III. Signs and Notices",
        questions: [
          { id: 15, type: QuestionType.MULTIPLE_CHOICE, questionText: "15. (WARNING: BEACH CLOSED DUE TO SHARK) What does the sign say?", options: ["A. Can't see shark", "B. No swimming, shark present", "C. Catch a shark here", "D. Call police"], correctAnswer: "B" },
          { id: 16, type: QuestionType.MULTIPLE_CHOICE, questionText: "16. (BUS STOP crossed out) What does the sign say?", options: ["A. Wait for bus here", "B. Park car here", "C. You can't go by bus", "D. Catch a taxi"], correctAnswer: "C" }
        ]
      },
      {
        title: "VI. Word Forms",
        questions: [
          { id: 29, type: QuestionType.FILL_IN_THE_BLANK, questionText: "29. The _________ idea is to protect all animals. (good)", correctAnswer: "best" },
          { id: 30, type: QuestionType.FILL_IN_THE_BLANK, questionText: "30. He's _________ with the students. Not many students know him. (popular)", correctAnswer: "unpopular" },
          { id: 31, type: QuestionType.FILL_IN_THE_BLANK, questionText: "31. Our _________ teacher is quite strict. (artist)", correctAnswer: "art" },
          { id: 32, type: QuestionType.FILL_IN_THE_BLANK, questionText: "32. My brother often _________ up late. (get)", correctAnswer: "gets" },
          { id: 33, type: QuestionType.FILL_IN_THE_BLANK, questionText: "33. The children _________ go to bed at about 9. (usual)", correctAnswer: "usually" },
          { id: 34, type: QuestionType.FILL_IN_THE_BLANK, questionText: "34. What _________ is the blobfish? (colourful)", correctAnswer: "colour" }
        ]
      },
      {
        title: "VII. Dictionary Entry (dangerous)",
        questions: [
          { id: 35, type: QuestionType.FILL_IN_THE_BLANK, questionText: "35. Eating too much oil is _________ your health. (dangerous)", correctAnswer: "dangerous to" },
          { id: 36, type: QuestionType.FILL_IN_THE_BLANK, questionText: "36. Travelling alone in the forest at night is _________ everyone. (dangerous)", correctAnswer: "dangerous for" }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "TEST 2",
    sections: [
      {
        title: "I. Reading Comprehension",
        questions: [
          { id: 1, type: QuestionType.MULTIPLE_CHOICE, questionText: "1. There's a _________ carnival every July.", options: ["A. long", "B. big", "C. small", "D. large"], correctAnswer: "B" },
          { id: 2, type: QuestionType.MULTIPLE_CHOICE, questionText: "2. She is _________ near her two sisters.", options: ["A. always", "B. never", "C. usually", "D. often"], correctAnswer: "C" },
          { id: 3, type: QuestionType.TRUE_FALSE, questionText: "3. Holly gives small presents to all the children in the street.", options: ["True", "False"], correctAnswer: "True" },
          { id: 4, type: QuestionType.TRUE_FALSE, questionText: "4. Grace's mother watches the film in the street.", options: ["True", "False"], correctAnswer: "False" }
        ]
      },
      {
        title: "II. Grammar & Vocabulary",
        questions: [
          { id: 5, type: QuestionType.MULTIPLE_CHOICE, questionText: "5. Different pronunciation:", options: ["A. cities", "B. stories", "C. stars", "D. streets"], correctAnswer: "D" },
          { id: 6, type: QuestionType.MULTIPLE_CHOICE, questionText: "6. Different pronunciation:", options: ["A. family", "B. father", "C. lamp", "D. bag"], correctAnswer: "B" },
          { id: 7, type: QuestionType.MULTIPLE_CHOICE, questionText: "7. Different stress pattern:", options: ["A. around", "B. homework", "C. football", "D. normal"], correctAnswer: "A" },
          { id: 8, type: QuestionType.MULTIPLE_CHOICE, questionText: "8. Different stress pattern:", options: ["A. pollution", "B. endanger", "C. together", "D. skyscraper"], correctAnswer: "D" },
          { id: 9, type: QuestionType.MULTIPLE_CHOICE, questionText: "9. How many _________ can this parrot speak?", options: ["A. wings", "B. languages", "C. camels", "D. countries"], correctAnswer: "B" },
          { id: 10, type: QuestionType.MULTIPLE_CHOICE, questionText: "10. Where can you find the _________ about wild animals?", options: ["A. explain", "B. pollution", "C. information", "D. leaflet"], correctAnswer: "C" },
          { id: 11, type: QuestionType.MULTIPLE_CHOICE, questionText: "11. How about _________ basketball after school?", options: ["A. watching", "B. flying", "C. playing", "D. speaking"], correctAnswer: "C" },
          { id: 12, type: QuestionType.MULTIPLE_CHOICE, questionText: "12. Sheila has breakfast and then she _________.", options: ["A. gets dresses", "B. gets dressed", "C. gets dress", "D. get dress"], correctAnswer: "B" },
          { id: 13, type: QuestionType.MULTIPLE_CHOICE, questionText: "13. What do you want to do?", options: ["A. I'm into soccer", "B. You're welcome", "C. You're so nice", "D. Not bad"], correctAnswer: "A" },
          { id: 14, type: QuestionType.MULTIPLE_CHOICE, questionText: "14. How often do you listen _________ music?", options: ["A. for", "B. in", "C. to", "D. off"], correctAnswer: "C" }
        ]
      },
      {
        title: "III. Signs and Notices",
        questions: [
          { id: 15, type: QuestionType.MULTIPLE_CHOICE, questionText: "15. (Circle with drink crossed out) What does the sign say?", options: ["A. Pub ahead", "B. Drive under influence", "C. Drunk drivers", "D. Mustn't drive after drinking"], correctAnswer: "D" },
          { id: 16, type: QuestionType.MULTIPLE_CHOICE, questionText: "16. (Cash Only) What does the notice say?", options: ["A. Accept only cash", "B. Out of cash", "C. Less charge for cash", "D. Exchange money here"], correctAnswer: "A" }
        ]
      },
      {
        title: "VI. Word Forms",
        questions: [
          { id: 29, type: QuestionType.FILL_IN_THE_BLANK, questionText: "29. She _________ the puppy and treats him well. (adopted)", correctAnswer: "adopts" },
          { id: 30, type: QuestionType.FILL_IN_THE_BLANK, questionText: "30. California is a big state with a large _________. (populated)", correctAnswer: "population" },
          { id: 31, type: QuestionType.FILL_IN_THE_BLANK, questionText: "31. Crossing the street... can be a _________. (dangerous)", correctAnswer: "danger" },
          { id: 32, type: QuestionType.FILL_IN_THE_BLANK, questionText: "32. In our town, snow is _________ because it is warm. (common)", correctAnswer: "uncommon" },
          { id: 33, type: QuestionType.FILL_IN_THE_BLANK, questionText: "33. I have some _________ news. (amaze)", correctAnswer: "amazing" },
          { id: 34, type: QuestionType.FILL_IN_THE_BLANK, questionText: "34. They _________ eat fast food. (rare)", correctAnswer: "rarely" }
        ]
      },
      {
        title: "VII. Dictionary Entry (success)",
        questions: [
          { id: 35, type: QuestionType.FILL_IN_THE_BLANK, questionText: "35. I'm not having much _________ communicating with him. (success)", correctAnswer: "success in" },
          { id: 36, type: QuestionType.FILL_IN_THE_BLANK, questionText: "36. We've tried to contact him, but so far _________. (success)", correctAnswer: "without success" }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "TEST 3",
    sections: [
      {
        title: "I. Reading Comprehension",
        questions: [
          { id: 1, type: QuestionType.MULTIPLE_CHOICE, questionText: "1. There's a big _________ every July.", options: ["A. flower festival", "B. carnival", "C. Thanksgiving", "D. Easter"], correctAnswer: "B" },
          { id: 2, type: QuestionType.MULTIPLE_CHOICE, questionText: "2. What does Grace do? - He _________ in the parade.", options: ["A. sings", "B. gives present", "C. dances", "D. wears costume"], correctAnswer: "C" },
          { id: 3, type: QuestionType.TRUE_FALSE, questionText: "3. Emma is a fantastic singer.", options: ["True", "False"], correctAnswer: "True" },
          { id: 4, type: QuestionType.TRUE_FALSE, questionText: "4. Grace's mother doesn't often make costumes for the parade.", options: ["True", "False"], correctAnswer: "False" }
        ]
      },
      {
        title: "II. Language Practice",
        questions: [
          { id: 5, type: QuestionType.MULTIPLE_CHOICE, questionText: "5. Different pronunciation:", options: ["A. chats", "B. helps", "C. sings", "D. thinks"], correctAnswer: "C" },
          { id: 6, type: QuestionType.MULTIPLE_CHOICE, questionText: "6. Different pronunciation:", options: ["A. bat", "B. rabbit", "C. giraffe", "D. panda"], correctAnswer: "C" },
          { id: 7, type: QuestionType.MULTIPLE_CHOICE, questionText: "7. Different stress:", options: ["A. protect", "B. common", "C. creature", "D. species"], correctAnswer: "A" },
          { id: 8, type: QuestionType.MULTIPLE_CHOICE, questionText: "8. Different stress:", options: ["A. relax", "B. danger", "C. survive", "D. adopt"], correctAnswer: "B" },
          { id: 9, type: QuestionType.MULTIPLE_CHOICE, questionText: "9. Do camels have _________?", options: ["A. backbones", "B. legs", "C. feet", "D. wings"], correctAnswer: "D" },
          { id: 10, type: QuestionType.MULTIPLE_CHOICE, questionText: "10. In what subject do you study numbers and shapes?", options: ["A. Arabic", "B. History", "C. Maths", "D. English"], correctAnswer: "C" },
          { id: 11, type: QuestionType.MULTIPLE_CHOICE, questionText: "11. She doesn't like art and she _________ okay at it.", options: ["A. isn't", "B. aren't", "C. doesn't", "D. don't"], correctAnswer: "A" },
          { id: 12, type: QuestionType.MULTIPLE_CHOICE, questionText: "12. Whales are amazing creatures that can _________ at 65km/h.", options: ["A. fly", "B. run", "C. grown", "D. swim"], correctAnswer: "D" },
          { id: 13, type: QuestionType.MULTIPLE_CHOICE, questionText: "13. These exercises are _________ than those exercises.", options: ["A. the difficulty", "B. more difficult", "C. the most difficult", "D. the difficult"], correctAnswer: "B" },
          { id: 14, type: QuestionType.MULTIPLE_CHOICE, questionText: "14. How high can an adult rabbit jump?", options: ["A. 130 cm", "B. 50 km/h", "C. 90%", "D. 40 kg"], correctAnswer: "A" }
        ]
      },
      {
        title: "III. Signs and Notices",
        questions: [
          { id: 15, type: QuestionType.MULTIPLE_CHOICE, questionText: "15. (CAUTION: BEAR IN AREA) What does the sign say?", options: ["A. Give food to bears", "B. Leave dirty clothes", "C. Ring bicycle bells", "D. Campers can see bears"], correctAnswer: "D" },
          { id: 16, type: QuestionType.MULTIPLE_CHOICE, questionText: "16. (NO SWIMMING) What does the sign say?", options: ["A. Can swim", "B. Cannot swim", "C. Swim alone", "D. Go fishing"], correctAnswer: "B" }
        ]
      },
      {
        title: "VI. Word Forms",
        questions: [
          { id: 29, type: QuestionType.FILL_IN_THE_BLANK, questionText: "29. _________ can change a child's life. (adopter)", correctAnswer: "Adoption" },
          { id: 30, type: QuestionType.FILL_IN_THE_BLANK, questionText: "30. A parent is like a _________. (protect)", correctAnswer: "protector" },
          { id: 31, type: QuestionType.FILL_IN_THE_BLANK, questionText: "31. The plants must _________ in winter. (survival)", correctAnswer: "survive" },
          { id: 32, type: QuestionType.FILL_IN_THE_BLANK, questionText: "32. The bridge is very _________. (danger)", correctAnswer: "dangerous" },
          { id: 33, type: QuestionType.FILL_IN_THE_BLANK, questionText: "33. Snow is _________ because it's warm. (common)", correctAnswer: "uncommon" },
          { id: 34, type: QuestionType.FILL_IN_THE_BLANK, questionText: "34. Find an ostrich _________. (easy)", correctAnswer: "easily" }
        ]
      },
      {
        title: "VII. Dictionary Entry (pollution)",
        questions: [
          { id: 35, type: QuestionType.FILL_IN_THE_BLANK, questionText: "35. Car exhaust is the main reason for air _________.", correctAnswer: "air pollution" },
          { id: 36, type: QuestionType.FILL_IN_THE_BLANK, questionText: "36. Use new _________ technologies to determine if equipment is on/off.", correctAnswer: "pollution control" }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "TEST 4",
    sections: [
      {
        title: "I. Reading Comprehension",
        questions: [
          { id: 1, type: QuestionType.MULTIPLE_CHOICE, questionText: "1. Well... there's a big _________ every July.", options: ["A. holiday", "B. carnival", "C. festival", "D. parade"], correctAnswer: "B" },
          { id: 2, type: QuestionType.MULTIPLE_CHOICE, questionText: "2. Grace usually _________ in the parade.", options: ["A. dances", "B. sings", "C. costumes", "D. plays"], correctAnswer: "A" },
          { id: 3, type: QuestionType.TRUE_FALSE, questionText: "3. Holly gives small presents to all the children.", options: ["True", "False"], correctAnswer: "True" },
          { id: 4, type: QuestionType.TRUE_FALSE, questionText: "4. Mum usually wears a lion costume in the parade.", options: ["True", "False"], correctAnswer: "False" }
        ]
      },
      {
        title: "II. Vocabulary & Grammar",
        questions: [
          { id: 5, type: QuestionType.MULTIPLE_CHOICE, questionText: "5. Different pronunciation:", options: ["A. eagles", "B. lions", "C. scorpions", "D. rats"], correctAnswer: "D" },
          { id: 6, type: QuestionType.MULTIPLE_CHOICE, questionText: "6. Different pronunciation:", options: ["A. interesting", "B. amazing", "C. exciting", "D. shopping"], correctAnswer: "B" },
          { id: 7, type: QuestionType.MULTIPLE_CHOICE, questionText: "7. Different stress pattern:", options: ["A. important", "B. beautiful", "C. colorful", "D. interesting"], correctAnswer: "A" },
          { id: 8, type: QuestionType.MULTIPLE_CHOICE, questionText: "8. Different stress pattern:", options: ["A. geography", "B. television", "C. photography", "D. celebrity"], correctAnswer: "B" },
          { id: 9, type: QuestionType.MULTIPLE_CHOICE, questionText: "9. Oceans, mountains, rivers... are in _________ class.", options: ["A. History", "B. Literature", "C. English", "D. Geography"], correctAnswer: "D" },
          { id: 10, type: QuestionType.MULTIPLE_CHOICE, questionText: "10. Thousands of species of _________ become extinct.", options: ["A. frogs", "B. fish", "C. animals", "D. bats"], correctAnswer: "C" },
          { id: 11, type: QuestionType.MULTIPLE_CHOICE, questionText: "11. This book _________ us lots of useful information.", options: ["A. gets", "B. takes", "C. checks", "D. provides"], correctAnswer: "D" },
          { id: 12, type: QuestionType.MULTIPLE_CHOICE, questionText: "12. Why do we _________ all animals?", options: ["A. keep", "B. kill", "C. protect", "D. watch"], correctAnswer: "C" },
          { id: 13, type: QuestionType.MULTIPLE_CHOICE, questionText: "13. Some subjects are _________ than others.", options: ["A. the most important", "B. more important", "C. the importance", "D. the important"], correctAnswer: "B" },
          { id: 14, type: QuestionType.MULTIPLE_CHOICE, questionText: "14. Are you free for movies next Sunday?", options: ["A. Sorry. Maybe next time", "B. I like smoothies", "C. I'm six", "D. Once a week"], correctAnswer: "A" }
        ]
      },
      {
        title: "III. Signs and Notices",
        questions: [
          { id: 15, type: QuestionType.MULTIPLE_CHOICE, questionText: "15. (Squirrel with prohibited sign) What does it mean?", options: ["A. No litter", "B. Do not feed wildlife", "C. No entry", "D. No peanuts"], correctAnswer: "B" },
          { id: 16, type: QuestionType.MULTIPLE_CHOICE, questionText: "16. (Never go with a stranger) What is it about?", options: ["A. May follow", "B. Can follow", "C. Don't have to follow", "D. Ought to follow"], correctAnswer: "C" }
        ]
      },
      {
        title: "VI. Word Forms",
        questions: [
          { id: 29, type: QuestionType.FILL_IN_THE_BLANK, questionText: "29. A parent is like a _________. (protect)", correctAnswer: "protector" },
          { id: 30, type: QuestionType.FILL_IN_THE_BLANK, questionText: "30. My mother usually does the _________. (house)", correctAnswer: "housework" },
          { id: 31, type: QuestionType.FILL_IN_THE_BLANK, questionText: "31. Mr. Wilson is _________ with the students. (popularity)", correctAnswer: "unpopular" },
          { id: 32, type: QuestionType.FILL_IN_THE_BLANK, questionText: "32. Extra toppings are _________. (option)", correctAnswer: "optional" },
          { id: 33, type: QuestionType.FILL_IN_THE_BLANK, questionText: "33. The best way to _________ is on foot. (exploration)", correctAnswer: "explore" },
          { id: 34, type: QuestionType.FILL_IN_THE_BLANK, questionText: "34. He speaks Vietnamese _________. (fluent)", correctAnswer: "fluently" }
        ]
      },
      {
        title: "VII. Dictionary Entry (adventure)",
        questions: [
          { id: 35, type: QuestionType.FILL_IN_THE_BLANK, questionText: "35. The Metro - it's quite _________.", correctAnswer: "an adventure" },
          { id: 36, type: QuestionType.FILL_IN_THE_BLANK, questionText: "36. He's got no _________.", correctAnswer: "sense of adventure" }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "TEST 5",
    sections: [
      {
        title: "I. Reading Comprehension",
        questions: [
          { id: 1, type: QuestionType.MULTIPLE_CHOICE, questionText: "1. There's a big carnival every _________.", options: ["A. July", "B. June", "C. October", "D. November"], correctAnswer: "A" },
          { id: 2, type: QuestionType.MULTIPLE_CHOICE, questionText: "2. Grace _________ in the parade.", options: ["A. runs", "B. does", "C. sings", "D. dances"], correctAnswer: "D" },
          { id: 3, type: QuestionType.TRUE_FALSE, questionText: "3. Grace's mum often makes costumes for the parade.", options: ["True", "False"], correctAnswer: "True" },
          { id: 4, type: QuestionType.TRUE_FALSE, questionText: "4. Grace doesn't like the carnival.", options: ["True", "False"], correctAnswer: "False" }
        ]
      },
      {
        title: "II. Vocabulary & Grammar",
        questions: [
          { id: 5, type: QuestionType.MULTIPLE_CHOICE, questionText: "5. Different pronunciation:", options: ["A. washes", "B. wishes", "C. makes", "D. witches"], correctAnswer: "C" },
          { id: 6, type: QuestionType.MULTIPLE_CHOICE, questionText: "6. Different pronunciation:", options: ["A. red", "B. help", "C. desk", "D. mother"], correctAnswer: "D" },
          { id: 7, type: QuestionType.MULTIPLE_CHOICE, questionText: "7. Different stress pattern:", options: ["A. arrive", "B. begin", "C. answer", "D. machine"], correctAnswer: "C" },
          { id: 8, type: QuestionType.MULTIPLE_CHOICE, questionText: "8. Different stress pattern:", options: ["A. London", "B. costume", "C. parade", "D. music"], correctAnswer: "C" },
          { id: 9, type: QuestionType.MULTIPLE_CHOICE, questionText: "9. A lot of people in the _________.", options: ["A. store", "B. cabin", "C. passenger", "D. swimming pool"], correctAnswer: "D" },
          { id: 10, type: QuestionType.MULTIPLE_CHOICE, questionText: "10. The _________ prepare very good food.", options: ["A. chefs", "B. customers", "C. passengers", "D. tourists"], correctAnswer: "A" },
          { id: 11, type: QuestionType.MULTIPLE_CHOICE, questionText: "11. She likes _________ online.", options: ["A. chatting", "B. chat", "C. to chat", "D. chatted"], correctAnswer: "A" },
          { id: 12, type: QuestionType.MULTIPLE_CHOICE, questionText: "12. She often _________ in the library.", options: ["A. walks", "B. washes", "C. wears", "D. studies"], correctAnswer: "D" },
          { id: 13, type: QuestionType.MULTIPLE_CHOICE, questionText: "13. Weather in HCM city is _________ than Da Lat.", options: ["A. hoter", "B. more hotter", "C. hotter", "D. hot"], correctAnswer: "C" },
          { id: 14, type: QuestionType.MULTIPLE_CHOICE, questionText: "14. Can I go to Lan's house on Saturday?", options: ["A. No, I don't think so", "B. No, I'm not", "C. Yes, of course you can", "D. Yes, I'm afraid you can't"], correctAnswer: "C" }
        ]
      },
      {
        title: "III. Signs and Notices",
        questions: [
          { id: 15, type: QuestionType.MULTIPLE_CHOICE, questionText: "15. (NO Pushing) What does the sign say?", options: ["A. Allowed to push", "B. Watch steps", "C. Dangerous if you push", "D. Don't enter"], correctAnswer: "C" },
          { id: 16, type: QuestionType.MULTIPLE_CHOICE, questionText: "16. (Person crossing railway) What does it say?", options: ["A. Cross road here", "B. Find railway stations", "C. Railway tracks here", "D. Don't cross tracks"], correctAnswer: "D" }
        ]
      },
      {
        title: "VI. Word Forms",
        questions: [
          { id: 29, type: QuestionType.FILL_IN_THE_BLANK, questionText: "29. Football is my favourite _________. (sporty)", correctAnswer: "sport" },
          { id: 30, type: QuestionType.FILL_IN_THE_BLANK, questionText: "30. The weather today is very _________. (beauty)", correctAnswer: "beautiful" },
          { id: 31, type: QuestionType.FILL_IN_THE_BLANK, questionText: "31. She always says nice things. She is _________. (unkind)", correctAnswer: "kind" },
          { id: 32, type: QuestionType.FILL_IN_THE_BLANK, questionText: "32. Every day, he _________ to school. (go)", correctAnswer: "goes" },
          { id: 33, type: QuestionType.FILL_IN_THE_BLANK, questionText: "33. Reads the story _________. (careful)", correctAnswer: "carefully" },
          { id: 34, type: QuestionType.FILL_IN_THE_BLANK, questionText: "34. A lot of _________ in the classroom. (noisy)", correctAnswer: "noise" }
        ]
      },
      {
        title: "VII. Dictionary Entry (wonderful)",
        questions: [
          { id: 35, type: QuestionType.FILL_IN_THE_BLANK, questionText: "35. Clara is a _________ with a big heart.", correctAnswer: "wonderful person" },
          { id: 36, type: QuestionType.FILL_IN_THE_BLANK, questionText: "36. This club is a _________ to learn new skills.", correctAnswer: "wonderful opportunity" }
        ]
      }
    ]
  }
];
