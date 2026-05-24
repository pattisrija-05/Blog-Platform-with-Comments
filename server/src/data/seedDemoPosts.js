require("dotenv").config();

const connectDB = require("../config/db");
const Post = require("../models/Post");
const User = require("../models/User");

const demoUsers = [
  {
    name: "Amit Sharma",
    email: "amit.sharma@example.com",
    password: "password123"
  },
  {
    name: "Priya Patel",
    email: "priya.patel@example.com",
    password: "password123"
  },
  {
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    password: "password123"
  },
  {
    name: "Ananya Iyer",
    email: "ananya.iyer@example.com",
    password: "password123"
  },
  {
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    password: "password123"
  },
  {
    name: "Divya Nair",
    email: "divya.nair@example.com",
    password: "password123"
  },
  {
    name: "Rohan Gupta",
    email: "rohan.gupta@example.com",
    password: "password123"
  },
  {
    name: "Kavitha Krishnan",
    email: "kavitha.krishnan@example.com",
    password: "password123"
  },
  {
    name: "Sanjay Mehta",
    email: "sanjay.mehta@example.com",
    password: "password123"
  },
  {
    name: "Sneha Rao",
    email: "sneha.rao@example.com",
    password: "password123"
  },
  {
    name: "Arjun Verma",
    email: "arjun.verma@example.com",
    password: "password123"
  }
];

const demoPosts = [
  {
    title: "Amit Sharma: The street food vendor who serves smiles and warm stories in Old Delhi",
    authorEmail: "amit.sharma@example.com",
    body: `Every morning at 5:00 AM, before the sun begins to warm the ancient stones of Chandni Chowk, Amit Sharma is already light on his feet, preparing the spices for his legendary kachoris. For Amit, street food is not just a business; it is a repository of Old Delhi's rich culinary history.

Amit took over the small stall from his grandfather, who started it in 1952. While the city around them has transformed with metro lines and glass malls, Amit's recipes remain beautifully unchanged. The secrets lie in the precise ratio of fennel seeds, dried mango powder, and the slow, wood-fired frying technique.

But what truly draws people to Amit's corner is his legendary hospitality. Every customer is greeted with a warm smile and a story about the narrow lanes of the bazaar. Amit keeps a small notebook where he writes down the favorite jokes and memories shared by his regular visitors. "A full stomach is good," Amit says, "but a happy heart is what makes people return."`,
    createdAt: new Date("2026-05-24T08:30:00Z"),
    comments: [
      {
        userEmail: "priya.patel@example.com",
        text: "This is beautiful! Chandni Chowk has the best food and stories. Amit's stall is indeed legendary."
      },
      {
        userEmail: "rajesh.kumar@example.com",
        text: "Raju bhaiya's kachoris are unmatched. I try to visit every time I am in Delhi."
      }
    ]
  },
  {
    title: "Priya Patel: Cultivating urban rooftop gardens in bustling Mumbai",
    authorEmail: "priya.patel@example.com",
    body: `In the concrete jungle of Mumbai, Priya Patel is on a mission to reclaim the city's rooftops. An architect by training, Priya realized that while land is scarce on the ground, thousands of acres of flat concrete roofs sit empty under the intense Indian sun.

Three years ago, she started the 'Green Tops' initiative. Priya designs modular, lightweight organic gardening systems that can be installed on apartment rooftops without causing structural damage. She teaches residents how to turn kitchen waste into rich compost and grow their own fresh produce.

Today, her rooftop garden produces over 50 kilograms of fresh tomatoes, chilies, spinach, and herbs every month, shared among the building's families. "Rooftop farming doesn't just feed us," Priya explains. "It cools the building, attracts butterflies, and brings neighbors together in a city where people often don't even know who lives next door."`,
    createdAt: new Date("2026-05-22T10:15:00Z"),
    comments: [
      {
        userEmail: "rohan.gupta@example.com",
        text: "Fascinating! I've been trying to grow tomatoes on my small balcony, but a community rooftop setup is on another level."
      },
      {
        userEmail: "divya.nair@example.com",
        text: "We desperately need more green lungs in Mumbai. Thank you for leading this, Priya!"
      }
    ]
  },
  {
    title: "Rajesh Kumar: Reviving the traditional handloom weaving heritage of Varanasi",
    authorEmail: "rajesh.kumar@example.com",
    body: `Varanasi is famous for its ghats, its temples, and the peerless beauty of its handloom sarees. However, the rise of cheap powerloom imitations has pushed thousands of traditional weavers into extreme poverty. Rajesh Kumar, a master weaver, is fighting back to save this centuries-old heritage.

Rajesh established a collaborative workshop called 'Sutra Weaves' to bring young artisans back to the handloom. By paying fair wages and introducing modern, elegant designs that appeal to younger buyers, he has made handloom weaving a viable and respected profession once more.

Each saree at Sutra Weaves takes anywhere from fifteen days to three months to complete. "A powerloom makes a fabric in minutes, but it lacks soul," Rajesh explains, pointing to the delicate silver zari threads on a semi-finished saree. "Every handloom piece carries the weaver's heartbeat, their focus, and the story of our holy city."`,
    createdAt: new Date("2026-05-18T14:45:00Z"),
    comments: [
      {
        userEmail: "ananya.iyer@example.com",
        text: "The intricate patterns of Banarasi sarees are a national treasure. I hope this art form thrives forever."
      },
      {
        userEmail: "sanjay.mehta@example.com",
        text: "A wonderful initiative to support local artisans. Handloom is sustainable and uniquely beautiful."
      }
    ]
  },
  {
    title: "Ananya Iyer: Demystifying classical Carnatic music for the digital generation",
    authorEmail: "ananya.iyer@example.com",
    body: `Classical music is often seen as intimidating, bound by strict rules and centuries of academic tradition. Carnatic singer Ananya Iyer is changing that perception by using social media and digital tools to bring the ancient ragas to Gen-Z listeners.

Ananya creates short, engaging video essays that break down complex musical scales (ragas) using popular movie soundtracks and modern pop songs as references. She explains the emotional core of each raga and shows how classical structures form the basis of modern melodies.

Through her virtual masterclasses, Ananya has taught hundreds of young students across the globe. "Carnatic music isn't a museum piece to be kept under glass," Ananya says. "It's a living, breathing language of emotion. Once you understand the basic grammar, you realize it belongs to everyone."`,
    createdAt: new Date("2026-05-15T11:20:00Z"),
    comments: [
      {
        userEmail: "kavitha.krishnan@example.com",
        text: "Stellar work, Ananya! Combining classical music with tech is a game changer for preserving our arts."
      },
      {
        userEmail: "vikram.singh@example.com",
        text: "I absolutely loved the fusion covers you did recently. It made me appreciate the ragas so much more!"
      }
    ]
  },
  {
    title: "Vikram Singh: Tracking the elusive snow leopards of Spiti Valley",
    authorEmail: "vikram.singh@example.com",
    body: `High in the Himalayas, where the air is thin and temperatures drop far below freezing, wildlife biologist Vikram Singh spends his winters scanning the rocky, snow-draped ridges of the Spiti Valley. His target is the 'ghost of the mountains'—the snow leopard.

Vikram's research focuses on community-based conservation. By working closely with local pastoralists, he helps set up predator-proof livestock corrals and insurance schemes, turning former conflicts between leopards and villagers into a peaceful, supportive co-existence.

His breathtaking photographs of these elusive big cats have been featured in international magazines, but Vikram remains humble. "The camera is just a tool to tell their story," Vikram notes. "The real heroes are the Spiti villagers who share their sacred mountain home with these magnificent creatures."`,
    createdAt: new Date("2026-05-10T09:00:00Z"),
    comments: [
      {
        userEmail: "arjun.verma@example.com",
        text: "Spiti is breathtaking. Amazing photography and dedication to conservation, Vikram!"
      },
      {
        userEmail: "sneha.rao@example.com",
        text: "This requires immense patience and resilience in harsh weather. Kudos to you and the team."
      }
    ]
  },
  {
    title: "Divya Nair: Empowering rural women through co-operative organic farming in Kerala",
    authorEmail: "divya.nair@example.com",
    body: `In a lush, green village nestled in Wayanad, Kerala, Divya Nair is leading a quiet revolution. She founded 'Haritha Farms,' an all-women agricultural co-operative that specializes in organic farming and traditional spice cultivation.

What started with just five women has grown into a bustling network of over a hundred female farmers. Divya's co-operative provides training in sustainable farming, provides high-quality seeds, and bridges the gap between rural farms and urban buyers.

The co-operative has not only restored the soil through organic methods but has also given these women financial independence and a strong voice in their community. "When a woman earns her own living, she invests it in her children's education and the family's health," Divya says. "Our spices are pure, but our primary crop is empowerment."`,
    createdAt: new Date("2026-05-05T16:30:00Z"),
    comments: [
      {
        userEmail: "amit.sharma@example.com",
        text: "Outstanding initiative. True empowerment begins from the grassroots and the soil."
      },
      {
        userEmail: "ananya.iyer@example.com",
        text: "The cardamom and turmeric from your co-op are of exceptional quality. Highly recommended!"
      }
    ]
  },
  {
    title: "Rohan Gupta: Crafting sustainable bamboo bicycles in Northeast India",
    authorEmail: "rohan.gupta@example.com",
    body: `Rohan Gupta, an industrial designer based in Assam, is combining nature's strongest grass with modern engineering to create 'Bambusa Bicycles'—lightweight, durable, and highly sustainable bikes made from local bamboo.

Bamboo has excellent vibration-dampening properties, making it an incredibly comfortable frame material for bumpy Indian roads. Rohan works with local bamboo craftsmen to select the perfect stalks of solid 'Bhaluka' bamboo, which are then treated, cured, and joined using hemp fibers and epoxy.

Each bike is completely handcrafted and unique. By sourcing materials locally and employing rural artisans, Rohan's enterprise supports the local forest economy. "Bamboo is the future of sustainable transport," Rohan asserts. "It is fast-growing, absorbs carbon, and makes for a ride that is smooth, beautiful, and light."`,
    createdAt: new Date("2026-04-28T12:00:00Z"),
    comments: [
      {
        userEmail: "vikram.singh@example.com",
        text: "I'd love to buy one of these for city riding! Are you shipping to Delhi yet?"
      },
      {
        userEmail: "rajesh.kumar@example.com",
        text: "Bamboo is incredibly sturdy and resilient. Excellent combination of design and local craftsmanship."
      }
    ]
  },
  {
    title: "Kavitha Krishnan: Designing low-cost healthcare diagnostics for remote Indian villages",
    authorEmail: "kavitha.krishnan@example.com",
    body: `For millions of people living in remote Indian villages, getting a basic blood test or health checkup requires traveling for hours to the nearest city. Biomedical engineer Kavitha Krishnan decided to bridge this critical gap using technology.

Working in her research lab, Kavitha developed a portable, solar-powered diagnostic kit that can perform up to twenty essential medical tests in under fifteen minutes, costing just a fraction of standard lab fees. The results are securely sent via a mobile app to off-site doctors for immediate review.

Her startup, 'Sanjeevani Tech,' has deployed these kits to primary health centers across rural Bihar and Odisha. "Technology is meaningless if it doesn't reach the people who need it the most," Kavitha says. "Our goal is to ensure that healthcare is a basic right, not a geographical privilege."`,
    createdAt: new Date("2026-04-20T08:15:00Z"),
    comments: [
      {
        userEmail: "sanjay.mehta@example.com",
        text: "This is lifesaving technology. Thank you for your incredible service, Kavitha."
      },
      {
        userEmail: "sneha.rao@example.com",
        text: "Incredible engineering. The solar-powered aspect is brilliant for areas with power cuts."
      }
    ]
  },
  {
    title: "Sanjay Mehta: Bridging the digital divide for elderly citizens in Bangalore",
    authorEmail: "sanjay.mehta@example.com",
    body: `In India's tech capital, Bangalore, the rapid shift to digital services has left many elderly citizens feeling isolated and overwhelmed. Sanjay Mehta, a retired bank manager, decided to dedicate his free time to teaching digital literacy to seniors.

Sanjay started 'Digital Dadas & Dadis' workshops in community halls. He patiently guides seniors through the basics of smartphone security, online banking, video calling distant family members, and booking digital cab services.

His classroom is filled with laughter, patience, and mutual encouragement. Sanjay understands the unique hesitation seniors feel when using new tech. "They aren't slow; they are just afraid of making a mistake," Sanjay explains. "Once you remove the fear and show them how to navigate safely, they embrace the technology with absolute joy."`,
    createdAt: new Date("2026-04-15T15:40:00Z"),
    comments: [
      {
        userEmail: "priya.patel@example.com",
        text: "My grandfather attended one of your sessions! He is now comfortably video calling all his cousins. Thank you!"
      },
      {
        userEmail: "rohan.gupta@example.com",
        text: "This is incredibly heartwarming and highly practical. Keeping seniors connected is so important."
      }
    ]
  },
  {
    title: "Sneha Rao: Preserving the rich biodiversity of the Western Ghats through community action",
    authorEmail: "sneha.rao@example.com",
    body: `The Western Ghats of India are one of the world's most critical biodiversity hotspots, home to thousands of rare species of flora and fauna. However, deforestation and unplanned development threaten this fragile ecosystem. Ecologist Sneha Rao is leading a community-driven conservation campaign.

Sneha works directly with forest-dwelling communities and schools bordering the reserve forests. She facilitates tree-planting drives, helps document local medicinal plants, and runs workshops on reducing human-wildlife conflict.

By empowering the local youth as 'Forest Guardians' and equipping them with basic mapping tools, she has helped stop illegal logging and wildlife poaching in her region. "The forest belongs to the community," Sneha states. "When local people become its guardians, conservation becomes self-sustaining and incredibly powerful."`,
    createdAt: new Date("2026-04-02T10:00:00Z"),
    comments: [
      {
        userEmail: "divya.nair@example.com",
        text: "The Western Ghats are a global treasure. We must safeguard them for the next generations."
      },
      {
        userEmail: "arjun.verma@example.com",
        text: "Highly inspiring read. Involving the local youth is the best way to ensure long-term change."
      }
    ]
  },
  {
    title: "Arjun Verma: The quest to document the disappearing folk languages of India",
    authorEmail: "arjun.verma@example.com",
    body: `India is a land of incredible linguistic diversity, but over the last few decades, dozens of unique tribal and folk languages have vanished forever. Linguist Arjun Verma is on a tireless quest to record and archive these oral histories before they are lost to time.

Equipped with a high-quality field microphone, a notebook, and boundless curiosity, Arjun travels to remote villages in Jharkhand, Himachal Pradesh, and the Northeast. He sits with village elders, recording their traditional folk songs, stories, jokes, and historical narratives.

His digital archive, 'Bhasha Trust,' is free and open to researchers worldwide. "A language is not just a collection of words," Arjun reflects. "It is an entire worldview, a unique way of looking at nature, relationships, and existence. When a language dies, a unique window to the human experience closes forever."`,
    createdAt: new Date("2026-03-20T09:30:00Z"),
    comments: [
      {
        userEmail: "amit.sharma@example.com",
        text: "Language is culture itself. Once lost, a whole heritage disappears. Thank you for this monumental work."
      },
      {
        userEmail: "kavitha.krishnan@example.com",
        text: "Such a vital and urgent project. Your archive will be an invaluable resource for generations to come."
      }
    ]
  }
];

async function seedDemoPosts() {
  await connectDB();

  // Clear existing users and posts to ensure a perfectly clean and updated database
  console.log("Clearing existing posts and users from the database...");
  await Post.deleteMany({});
  await User.deleteMany({});

  const usersByEmail = {};
  for (const userData of demoUsers) {
    // We create the user. The pre-save hook will hash the password.
    const user = await User.create(userData);
    usersByEmail[user.email] = user;
  }

  let createdCount = 0;

  for (const postData of demoPosts) {
    const post = new Post({
      title: postData.title,
      body: postData.body,
      author: usersByEmail[postData.authorEmail]._id,
      comments: postData.comments.map((comment) => ({
        text: comment.text,
        user: usersByEmail[comment.userEmail]._id
      }))
    });

    // Manually set custom createdAt to ensure distinct dates in the past
    post.createdAt = postData.createdAt;
    
    // Save without letting mongoose overwrite timestamps
    await post.save({ timestamps: false });

    createdCount += 1;
  }

  console.log(`Seed complete. Added ${createdCount} demo posts with Indian authors, unique dates, and community comments.`);
  process.exit(0);
}

seedDemoPosts().catch((error) => {
  console.error(error);
  process.exit(1);
});
