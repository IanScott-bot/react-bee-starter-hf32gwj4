import React, { useState, useEffect } from "react";
export default function BeeGardenMuseumTracker() {

  const rarities = [

    "Common",

    "Uncommon",

    "Rare",

    "Epic",

    "Legendary",

    "Mythical",

    "Premium",

    "Prismatic",

  ];

  const sizes = ["None", "Big", "Large", "Giant", "Titanic", "Colossal"];

  const eggs = [

  {

    name: "Seedling Egg",

    rarity: "Common",

    flowers: ["Daisy", "Camellia", "Iris"],

  },

  {

    name: "Leafy Egg",

    rarity: "Uncommon",

    flowers: ["Pansy", "Tulip", "Cornflower", "Lily"],

  },

  {

    name: "Buzzing Egg",

    rarity: "Rare",

    flowers: ["Thistle", "Snowdrop", "Pomeflower", "Dandelion", "Kitty Tower"],

  },

  {

    name: "Icey Egg",

    rarity: "Rare",

    flowers: ["Pinkbells", "Succulent", "Sunflower", "Nuzwat", "Glacier Heart"],

  },

  {

    name: "Blaze Egg",

    rarity: "Epic",

    flowers: ["Lobelia", "Bell Flower", "Cactus", "Orchid", "Rose"],

  },

  {

    name: "Crystal Egg",

    rarity: "Epic",

    flowers: ["Zombie Flower", "Pink Bloom", "Zebra Flower", "Desert Wild Flower", "Crystal Daisy"],

  },

  {

    name: "Snowy Egg",

    rarity: "Epic",

    flowers: ["Crystallized Petal", "Icecap Bloom", "Boreal Bell", "Polar Spire", "Shimmering Lichen", "Snowy Tree"],

  },

  {

    name: "Prism Egg",

    rarity: "Legendary",

    flowers: ["Unicorn Petunia", "Cyber Flower", "Ghost Iris", "Dragon Flower", "Twilight Amarillis"],

  },

  {

    name: "Toxic Egg",

    rarity: "Legendary",

    flowers: ["Spider Lilly", "Void Bloom", "White Nocturne", "Bug Eater", "Glow Berry"],

  },

  {

    name: "Permafrost Egg",

    rarity: "Mythical",

    flowers: ["Winter Rose", "Hellebore", "Frost Lily", "Holly Bloom", "Poinsettia Blossom"],

  },

  {

    name: "Radiant Egg",

    rarity: "Mythical",

    flowers: ["Radiance Lily", "Lightbloom", "Sunpetal", "Halo Orchid", "Gleamblossom"],

  },

  {

    name: "Solar Egg",

    rarity: "Mythical",

    flowers: ["Eclipse Bloom", "Moonlace Orchid", "Nebula Rose", "Solar Iris", "Starpetal"],

  },

  {

    name: "Void Egg",

    rarity: "Mythical",

    flowers: ["Ember Spark", "Ocean Bloom", "Prism Petal", "Bubble Lotus", "Darkflare Rose"],

  },

  {

    name: "Mystery Egg",

    rarity: "Secret",

    flowers: ["Ivory Iris", "Bamboo", "Snapdragon", "Crimson Widow", "Frostburn Rose"],

  },

  {

    name: "Mystery Egg 2",

    rarity: "Secret",

    flowers: ["Chimebloom", "Stinger", "Storm Rose", "Permafrost Lily", "Snakeberry"],

  },

  {

    name: "Alien Egg",

    rarity: "Prismatic",

    flowers: ["Red Eye", "Mushroom Spore", "Jelly Pads", "Monsterbloom", "UFO Flower"],

  },

  {

    name: "Fairy Egg",

    rarity: "Prismatic",

    flowers: ["Lantern Plant", "Fairy Tulip", "Fairy Wings", "Star Bell", "Fairy Queentessa"],

  },

  {

    name: "Rose Egg",

    rarity: "Prismatic",

    flowers: ["Ceekla Bloom", "Watcher Rose", "Cyber Bloom", "Night Feather", "Iron Jaw"],

  },

  {

    name: "Arcade Egg",

    rarity: "Premium",

    flowers: ["Blocky Flower", "Pixel Daisy", "Happy Sunflower", "Sword", "Chaser Flower", "Nyan Cat", "Glitch Flower"],

  },

  {

    name: "Arcade Event Egg",

    rarity: "Premium",

    flowers: ["Cell Shade", "Gray Scale"],

  },

  {

    name: "Easter Egg",

    rarity: "Premium",

    flowers: ["Egg Bell", "Easter Bamboo", "Pastel Rose", "Nightshade", "Sleepy Bunny", "Easter Bunny", "Spring Blossom"],

  },

  {

    name: "Fossil Egg",

    rarity: "Premium",

    flowers: ["Bone Lilly", "Skeletal Rose", "Triceratops Baby", "Inspector Rex", "Sabertooth", "Spinosaurus", "Rexbloom"],

  },

  {

    name: "Fossil Event Egg",

    rarity: "Premium",

    flowers: ["Sunflowertops", "Megaraptor"],

  },

  {

    name: "Inspector Egg",

    rarity: "Premium",

    flowers: ["Beenspector", "Mafioso"],

  },

  {

    name: "Meteor Egg",

    rarity: "Premium",

    flowers: ["Red Star", "Meteor Flower"],

  },

  {

    name: "Pumpkin Egg",

    rarity: "Premium",

    flowers: ["Ghostleaf", "Mantis Reaper"],

  },

  {

    name: "Spring Egg",

    rarity: "Premium",

    flowers: ["Lantern Flower", "Cozy Shade", "Temple Lotus", "Blossom Fan", "Little Gardener", "Spring Blade", "Sakura Dragon"],

  },

  {

    name: "Spring Event Egg",

    rarity: "Premium",

    flowers: ["Spring Lotus", "Bonsai"],

  },

  {

    name: "Time Skip Egg",

    rarity: "Premium",

    flowers: ["Proto Daisy", "Wire Flower", "Gear Lilly", "Wisdom Clock", "Steampunk Lotus"],

  },

  {

    name: "Brainrot Egg",

    rarity: "Premium",

    flowers: ["Patapim", "Ballerina", "Sahur", "Assassino", "Bombardiro", "Trallalero", "LaVaca", "Strawberry Elephant"],

  },

  {

    name: "Christmas Egg",

    rarity: "Premium",

    flowers: ["Snowpuff", "Mistletoe", "Mean Flower Bee", "Gingerbread", "Elf", "Reindeer", "Santa"],

  },

  {

    name: "Dino Egg",

    rarity: "Premium",

    flowers: ["Dilophosaur", "Pterodactyl", "Triceratops", "T-Rex", "Brachiosaurus"],

  },

  {

    name: "Duality Egg",

    rarity: "Premium",

    flowers: ["Duality Complex", "Duality Rose"],

  },

  {

    name: "Duality Eclipse Egg",

    rarity: "Premium",

    flowers: ["Duality Duskbloom", "Duality Eclipse"],

  },

  {

    name: "John Pork Egg",

    rarity: "Premium",

    flowers: ["John's Phone", "John Pork"],

  },

  {

    name: "Playtime Eggift",

    rarity: "Premium",

    flowers: ["Flamepetal", "Blazeburst Lotus"],

  },

  {

    name: "Spirit Egg",

    rarity: "Premium",

    flowers: ["Shamisen", "Koi Harp"],

  },

  {

    name: "VIP Egg",

    rarity: "Premium",

    flowers: ["N/A"],

  },

  {

    name: "Taco Egg",

    rarity: "Premium",

    flowers: ["Taco Flower", "Mariachi Cactus"],

  },

  {

    name: "Admin Egg",

    rarity: "Premium Divine",

    flowers: ["Admin Starpetal", "Admin Eye"],

  },

];

  const [selectedRarity, setSelectedRarity] = React.useState("All");

  const [search, setSearch] = React.useState("");

  const [menuOpen, setMenuOpen] = React.useState(false);

  const [flowerStates, setFlowerStates] = useState(() => {
  const saved = localStorage.getItem("museumTrackerProgress");
  return saved ? JSON.parse(saved) : {};
});

useEffect(() => {
  localStorage.setItem(
    "museumTrackerProgress",
    JSON.stringify(flowerStates)
  );
}, [flowerStates]);

  const totalFlowers = eggs.reduce(

    (sum, egg) => sum + egg.flowers.length,

    0

  );

  const completedFlowers = Object.values(flowerStates).filter(

    (value) => value && value !== "None"

  ).length;

  const filteredEggs = eggs.filter((egg) => {

    const matchesSearch = egg.name

      .toLowerCase()

      .includes(search.toLowerCase());

    const matchesRarity =

      selectedRarity === "All" || egg.rarity === selectedRarity;

    return matchesSearch && matchesRarity;

  });

  function updateFlowerState(flower, value) {

    setFlowerStates((prev) => ({

      ...prev,

      [flower]: value,
    }));
  }

  return (

    <div className="min-h-screen bg-[#111827] text-white p-4 font-sans">

      <div className="max-w-4xl mx-auto">

        <div className="flex items-center justify-between mb-6 gap-4">

          <input

            type="text"

            placeholder="Search eggs..."

            value={search}

            onChange={(e) => setSearch(e.target.value)}

            className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-3 outline-none focus:border-pink-400 transition"

          />

          <div className="relative">

            <button

              onClick={() => setMenuOpen(!menuOpen)}

              className="bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-3 hover:border-pink-400 transition"

            >

              ☰

            </button>

            {menuOpen && (

              <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-xl z-50 overflow-hidden">

                <button

                  onClick={() => {

                    setSelectedRarity("All");

                    setMenuOpen(false);

                  }}

                  className="w-full text-left px-4 py-3 hover:bg-zinc-800"

                >

                  All

                </button>

                {rarities.map((rarity) => (

                  <button

                    key={rarity}

                    onClick={() => {

                      setSelectedRarity(rarity);

                      setMenuOpen(false);

                    }}

                    className="w-full text-left px-4 py-3 hover:bg-zinc-800"

                  >

                    {rarity}

                  </button>

                ))}

              </div>

            )}

          </div>

        </div>

        <div className="mb-4 flex items-center justify-between text-sm">

          <div className="text-zinc-400">

            Showing: <span className="text-pink-400">{selectedRarity}</span>

          </div>

          <div className="text-green-400 font-medium">

            Flowers Completed: {completedFlowers}/{totalFlowers}

          </div>

        </div>

        <div className="mb-6 text-zinc-400 text-sm">

          Filter Active

        </div>

        <div className="space-y-6">

          {filteredEggs.map((egg) => (

            <div

              key={egg.name}

              className={`rounded-3xl p-4 border shadow-xl ${

                egg.rarity === "Common"
  ? "border-white/20 bg-zinc-900"
  : egg.rarity === "Uncommon"
  ? "border-cyan-300 bg-cyan-300/10"
  : egg.rarity === "Rare"
  ? "border-blue-500 bg-blue-500/10"
  : egg.rarity === "Epic"
  ? "border-purple-500 bg-purple-500/10"
  : egg.rarity === "Legendary"
  ? "border-yellow-400 bg-yellow-400/10"
  : egg.rarity === "Mythical"
  ? "border-red-500 bg-red-500/10"
  : egg.rarity === "Secret"
  ? "border-pink-500 bg-gradient-to-r from-pink-500/10 to-purple-500/10"
  : egg.rarity === "Prismatic"
  ? "border-pink-300 bg-gradient-to-r from-pink-200/10 via-yellow-200/10 to-cyan-200/10"
  : egg.rarity === "Premium Divine"
  ? "border-cyan-400 bg-gradient-to-r from-cyan-500/10 to-purple-500/10"
  : "border-rainbow bg-gradient-to-r from-red-500/10 via-yellow-500/10 to-blue-500/10"

              }`}

            >

              <h2 className="text-2xl font-bold mb-5">{egg.name}</h2>

              <div className="space-y-4">

                {egg.flowers.map((flower) => {

                  const currentValue = flowerStates[flower] || "None";

                  const completed = currentValue !== "None";

                  return (

                    <div

                      key={flower}

                      className={`rounded-2xl p-3 border transition ${

                        completed

                          ? "bg-green-500/20 border-green-500"

                          : "bg-zinc-900 border-zinc-700"

                      }`}

                    >

                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                        <span className="text-lg font-medium">{flower}</span>

                        <select

                          value={currentValue}

                          onChange={(e) =>

                            updateFlowerState(flower, e.target.value)

                          }

                          className="bg-zinc-900 border border-zinc-600 rounded-xl px-3 py-2 text-sm w-full outline-none focus:border-pink-400"

                        >

                          {sizes.map((size) => (

                            <option key={size} value={size}>

                              {size}

                            </option>

                          ))}

                        </select>

                      </div>

                    </div>

                  );

                })}

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}