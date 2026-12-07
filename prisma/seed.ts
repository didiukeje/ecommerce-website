import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const naira = (amount: number) => amount * 100;

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.stockMovement.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.adminUser.deleteMany();
  await prisma.contactMessage.deleteMany();

  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "Admin123!", 10);
  await prisma.adminUser.create({
    data: {
      email: (process.env.ADMIN_EMAIL || "admin@pebbleshovers.com").toLowerCase(),
      name: "Store Administrator",
      passwordHash,
    },
  });

  const categories = [
    {
      name: "Foods and Groceries",
      slug: "foods-and-groceries",
      description: "Everyday food staples, snacks, and household groceries.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Premium Long Grain Rice 5kg",
          slug: "premium-long-grain-rice-5kg",
          description: "Fragrant long grain rice packed for family meals. Store in a cool, dry place.",
          priceKobo: naira(12500),
          stock: 48,
          lowStockThreshold: 10,
          image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Cold-Pressed Groundnut Oil 2L",
          slug: "cold-pressed-groundnut-oil-2l",
          description: "Cooking oil with a clean nutty flavour, suitable for frying and everyday meals.",
          priceKobo: naira(7800),
          stock: 32,
          lowStockThreshold: 8,
          image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Honey Oat Breakfast Pack",
          slug: "honey-oat-breakfast-pack",
          description: "Rolled oats blended with honey flakes for a quick morning meal.",
          priceKobo: naira(4500),
          stock: 4,
          lowStockThreshold: 6,
          image: "https://images.unsplash.com/photo-1517673132405-a56a62b18be2?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Home Appliances",
      slug: "home-appliances",
      description: "Practical appliances for cooling, cleaning, and daily living.",
      image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Compact Standing Fan",
          slug: "compact-standing-fan",
          description: "Adjustable standing fan with three speeds and a quiet oscillation mode.",
          priceKobo: naira(28500),
          stock: 18,
          lowStockThreshold: 5,
          image: "https://images.unsplash.com/photo-1614597396930-cdad0c326dca?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Steam Iron with Ceramic Plate",
          slug: "steam-iron-ceramic-plate",
          description: "Lightweight steam iron with anti-drip control and a smooth ceramic soleplate.",
          priceKobo: naira(16200),
          stock: 21,
          lowStockThreshold: 5,
          image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Kitchen Appliances",
      slug: "kitchen-appliances",
      description: "Mixers, kettles, and tools that make cooking faster.",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Stainless Electric Kettle 1.7L",
          slug: "stainless-electric-kettle-17l",
          description: "Fast-boil kettle with auto shut-off and a wide lid for easy cleaning.",
          priceKobo: naira(19800),
          stock: 26,
          lowStockThreshold: 6,
          image: "https://images.unsplash.com/photo-1594218698846-cd2480a1a1d8?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "2-in-1 Blender and Grinder",
          slug: "2-in-1-blender-and-grinder",
          description: "Powerful kitchen blender with a dry mill for spices, nuts, and smoothies.",
          priceKobo: naira(34500),
          stock: 14,
          lowStockThreshold: 4,
          image: "https://images.unsplash.com/photo-1570222094114-d054a817e367?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Baby Products and Toys",
      slug: "baby-products-and-toys",
      description: "Gentle care items and toys for little ones.",
      image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Soft Cotton Baby Blanket",
          slug: "soft-cotton-baby-blanket",
          description: "Breathable cotton blanket with a gentle finish, machine washable.",
          priceKobo: naira(8900),
          stock: 22,
          lowStockThreshold: 5,
          image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Wooden Building Blocks Set",
          slug: "wooden-building-blocks-set",
          description: "Smooth wooden blocks in mixed shapes for early play and stacking.",
          priceKobo: naira(11200),
          stock: 3,
          lowStockThreshold: 5,
          image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Sports and Outdoor Equipment",
      slug: "sports-and-outdoor-equipment",
      description: "Gear for training, recreation, and outdoor days.",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066027b?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Size 5 Training Football",
          slug: "size-5-training-football",
          description: "Durable match-ready football with a textured grip for training and play.",
          priceKobo: naira(9500),
          stock: 30,
          lowStockThreshold: 8,
          image: "https://images.unsplash.com/photo-1486286702338-a4c8b38d4d1f?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Yoga Mat with Carry Strap",
          slug: "yoga-mat-with-carry-strap",
          description: "Non-slip yoga mat with extra cushioning and a simple carry strap.",
          priceKobo: naira(13400),
          stock: 16,
          lowStockThreshold: 4,
          image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Antiques and Collectibles",
      slug: "antiques-and-collectibles",
      description: "Selected vintage pieces and decorative collectibles.",
      image: "https://images.unsplash.com/photo-1452457807411-4979b707c5be?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Brass Table Clock",
          slug: "brass-table-clock",
          description: "Vintage-inspired brass clock with a clear face and quiet movement.",
          priceKobo: naira(27500),
          stock: 7,
          lowStockThreshold: 2,
          image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Hand-Carved Wooden Box",
          slug: "hand-carved-wooden-box",
          description: "A compact carved box for jewellery, letters, or keepsakes.",
          priceKobo: naira(18600),
          stock: 9,
          lowStockThreshold: 3,
          image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Fashion and Accessories",
      slug: "fashion-and-accessories",
      description: "Everyday clothing details and wearable accessories.",
      image: "https://images.unsplash.com/photo-1445205170230-053ca76d08a4?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Woven Tote Bag",
          slug: "woven-tote-bag",
          description: "Roomy tote with reinforced handles, suitable for market runs and work days.",
          priceKobo: naira(15500),
          stock: 20,
          lowStockThreshold: 5,
          image: "https://images.unsplash.com/photo-1590874103328-eac38a941f82?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Leather Belt Classic Brown",
          slug: "leather-belt-classic-brown",
          description: "Full-grain look belt with a simple metal buckle and adjustable holes.",
          priceKobo: naira(9800),
          stock: 24,
          lowStockThreshold: 6,
          image: "https://images.unsplash.com/photo-1624222247344-550fb60583c2?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Electronics and Gadgets",
      slug: "electronics-and-gadgets",
      description: "Phones accessories, audio, and useful everyday tech.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Wireless Earbuds Case Set",
          slug: "wireless-earbuds-case-set",
          description: "Compact wireless earbuds with a charging case and in-ear fit.",
          priceKobo: naira(24900),
          stock: 19,
          lowStockThreshold: 5,
          image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Fast Charge Power Bank 10000mAh",
          slug: "fast-charge-power-bank-10000mah",
          description: "Portable charger with dual USB ports and a clear battery indicator.",
          priceKobo: naira(17800),
          stock: 2,
          lowStockThreshold: 6,
          image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Home and Living",
      slug: "home-and-living",
      description: "Decor, bedding, and items that make a home feel settled.",
      image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Cotton Duvet Cover Set",
          slug: "cotton-duvet-cover-set",
          description: "Soft cotton duvet cover with two pillowcases in a calm neutral tone.",
          priceKobo: naira(32000),
          stock: 11,
          lowStockThreshold: 3,
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Ceramic Table Lamp",
          slug: "ceramic-table-lamp",
          description: "Warm bedside lamp with a ceramic base and a linen-look shade.",
          priceKobo: naira(21400),
          stock: 13,
          lowStockThreshold: 4,
          image: "https://images.unsplash.com/photo-1507473885805-1c26485c0314?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      name: "Health and Personal Care",
      slug: "health-and-personal-care",
      description: "Personal care, wellness, and everyday hygiene products.",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80",
      products: [
        {
          name: "Shea Body Lotion 400ml",
          slug: "shea-body-lotion-400ml",
          description: "Rich shea lotion for dry skin, lightly scented and quickly absorbed.",
          priceKobo: naira(6200),
          stock: 27,
          lowStockThreshold: 8,
          image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Herbal Toothpaste Twin Pack",
          slug: "herbal-toothpaste-twin-pack",
          description: "Mint herbal toothpaste in a value twin pack for daily use.",
          priceKobo: naira(2800),
          stock: 40,
          lowStockThreshold: 10,
          image: "https://images.unsplash.com/photo-1559591935-c6c92c6c2c4b?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
  ];

  for (const category of categories) {
    const created = await prisma.category.create({
      data: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        image: category.image,
      },
    });

    for (const product of category.products) {
      const saved = await prisma.product.create({
        data: {
          ...product,
          categoryId: created.id,
        },
      });
      await prisma.stockMovement.create({
        data: {
          productId: saved.id,
          type: "RECEIVED",
          quantity: product.stock,
          note: "Opening stock",
        },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
