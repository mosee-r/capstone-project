/**
 * 🇰🇪 TypeScript Kenya Fun Facts Bot
 * 
 * An interactive educational bot that displays fascinating facts about Kenya
 * Demonstrates:
 * - Async/await patterns
 * - Type safety with structured data
 * - Error handling
 * - Functional programming with TypeScript
 */

// Define a type for Kenya facts
interface KenyaFact {
  id: number;
  category: string;
  title: string;
  fact: string;
  emoji: string;
}

// Color codes for terminal output
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  green: "\x1b[32m",
  magenta: "\x1b[35m",
  red: "\x1b[31m",
  blue: "\x1b[34m",
};

/**
 * Format and display a Kenya fact with styling
 */
function displayFact(fact: KenyaFact): void {
  console.log(`\n${colors.magenta}${"=".repeat(70)}${colors.reset}`);
  console.log(`${colors.cyan}${colors.bright}${fact.emoji} FACT #${fact.id}: ${fact.title}${colors.reset}`);
  console.log(`${colors.blue}Category: ${fact.category}${colors.reset}`);
  console.log(`${colors.magenta}${"=".repeat(70)}${colors.reset}`);
  console.log(`\n${colors.yellow}${colors.bright}📖 Did you know?${colors.reset}`);
  console.log(`${colors.green}${fact.fact}${colors.reset}`);
  console.log(`\n${colors.magenta}${"=".repeat(70)}${colors.reset}\n`);
}

/**
 * Generate a random number between min and max
 */
function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Get a random Kenya fact from the database
 */
function getRandomKenyaFact(): KenyaFact {
  const factDatabase: KenyaFact[] = [
    {
      id: 1,
      category: "Geography",
      title: "Africa's Majestic Mountain",
      emoji: "⛰️",
      fact:
        "Mount Kenya is Africa's second-highest mountain at 5,199 meters (17,057 feet). It has two main peaks: Batian and Nelion, both permanently snow-capped despite Kenya's location near the Equator!",
    },
    {
      id: 2,
      category: "Wildlife",
      title: "The Great Wildebeest Migration",
      emoji: "🦁",
      fact:
        "Kenya's Maasai Mara National Reserve hosts one of Earth's greatest natural spectacles: over 1.5 million wildebeest migrate across the Serengeti-Mara ecosystem annually, creating an unforgettable sight.",
    },
    {
      id: 3,
      category: "Culture",
      title: "Nairobi's History",
      emoji: "🏙️",
      fact:
        "Nairobi means 'the place of cool waters' in the Maasai language. Founded in 1899 as a railway depot, it's now East Africa's largest and most cosmopolitan city.",
    },
    {
      id: 4,
      category: "Nature",
      title: "The Great Rift Valley",
      emoji: "🌍",
      fact:
        "Kenya sits on the Great Rift Valley, a massive geological feature stretching 6,000 km from Syria to Mozambique. It's home to stunning lakes and unique ecosystems.",
    },
    {
      id: 5,
      category: "Sports",
      title: "Running Dominance",
      emoji: "🏃",
      fact:
        "Kenyan runners are among the world's best distance runners. Kenya has produced numerous Olympic champions and world record holders in marathon and middle-distance running.",
    },
    {
      id: 6,
      category: "Biodiversity",
      title: "Unique Flora & Fauna",
      emoji: "🦒",
      fact:
        "Kenya's diverse landscapes support over 7,000 plant species and 990 bird species. The country is home to iconic animals: lions, elephants, giraffes, rhinos, and leopards.",
    },
    {
      id: 7,
      category: "History",
      title: "Cradle of Humanity",
      emoji: "🦴",
      fact:
        "Turkana Boy, a 1.5 million-year-old Homo erectus skeleton found in Kenya's Turkana Basin, is one of the most complete human ancestor fossils ever discovered.",
    },
    {
      id: 8,
      category: "Ocean",
      title: "Coral Reefs & Beaches",
      emoji: "🏖️",
      fact:
        "Kenya's Indian Ocean coast features pristine beaches and coral reefs. Diani Beach and Mombasa are world-renowned destinations with incredible marine biodiversity.",
    },
    {
      id: 9,
      category: "Technology",
      title: "M-Pesa Innovation",
      emoji: "📱",
      fact:
        "M-Pesa, launched in Kenya in 2007, revolutionized mobile money in Africa. It's now used by millions across the continent for payments and financial services.",
    },
    {
      id: 10,
      category: "Cuisine",
      title: "Culinary Treasures",
      emoji: "🍽️",
      fact:
        "Kenyan cuisine is diverse and flavorful: Ugali (cornmeal dish), Nyama Choma (grilled meat), Chapati (flatbread), and Samosas reflect influences from Arab, Indian, and African cultures.",
    },
  ];

  const randomIndex = getRandomNumber(0, factDatabase.length - 1);
  return factDatabase[randomIndex];
}

/**
 * Main bot function - displays Kenya facts
 */
async function kenyaFactsBot(): Promise<void> {
  console.log(`${colors.cyan}${colors.bright}`);
  console.log("╔═══════════════════════════════════════════════════╗");
  console.log("║   🇰🇪 WELCOME TO THE KENYA FUN FACTS BOT! 🇰🇪    ║");
  console.log("║       Discover the Magic of East Africa           ║");
  console.log("╚═══════════════════════════════════════════════════╝");
  console.log(`${colors.reset}`);

  console.log(
    `\n${colors.yellow}${colors.bright}🌍 Loading fascinating facts about Kenya...${colors.reset}\n`
  );

  // Display 5 random facts
  const numberOfFacts = 5;

  for (let i = 1; i <= numberOfFacts; i++) {
    console.log(
      `${colors.bright}[${i}/${numberOfFacts}] Fetching fact...${colors.reset}`
    );

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 600));

      const fact = getRandomKenyaFact();
      displayFact(fact);
    } catch (error) {
      console.error(`${colors.red}Error fetching fact: ${error}${colors.reset}`);
    }
  }

  // Summary
  console.log(`${colors.green}${colors.bright}`);
  console.log("╔═══════════════════════════════════════════════════╗");
  console.log("║  Thanks for exploring Kenya with TypeScript! 🇰🇪  ║");
  console.log("║    Keep learning and discovering new places! 🌍   ║");
  console.log("╚═══════════════════════════════════════════════════╝");
  console.log(`${colors.reset}\n`);
}

// Run the bot
kenyaFactsBot().catch((error) => {
  console.error(`${colors.red}Bot encountered an error: ${error}${colors.reset}`);
  process.exit(1);
});
