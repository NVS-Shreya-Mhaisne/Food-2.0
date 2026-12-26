import dotenv from "dotenv";
import mongoose from "mongoose";
import RestaurantModel from "./models/RestaurantModel.js";
import FoodModel from "./models/foodModels.js";

dotenv.config();

const newDishesByRestaurant = {
  "Kwality Refreshments": [
    {
      name: "Amul Cheese Pav Bhaji",
      description: "Rich, mashed spiced vegetables topped with a generous layer of shredded Amul cheese and butter-toasted pavs.",
      ingredients: "Potatoes, Tomatoes, Green Peas, Amul Cheese, Pav Bhaji Masala, Butter, Pav Buns",
      price: 169,
      category: "Pav Bhaji, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Paneer Tikka Pav Bhaji",
      description: "Signature spiced bhaji loaded with succulent grilled malai paneer cubes and served with soft butter pavs.",
      ingredients: "Fresh Malai Paneer, Mixed Veggies, Butter, Kashmiri Chilli, Spices, Lemon",
      price: 189,
      category: "Pav Bhaji, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Spicy Masala Pav (2 Pcs)",
      description: "Soft pav buns stuffed and slathered with zesty onion-tomato garlic masala gravy and fresh coriander.",
      ingredients: "Pav Buns, Garlic Chutney, Onions, Tomatoes, Butter, Coriander",
      price: 99,
      category: "Pav Bhaji, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Punjabi Chole Bhature Combo",
      description: "Fluffy golden bhaturas served with slow-cooked spicy Amritsari chole, pickled onions, and mint chutney.",
      ingredients: "Kabuli Chana, Flour Bhature, Ginger, Green Chillies, Amritsari Spices, Pickle",
      price: 179,
      category: "North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Mumbai Street Style Tawa Pulao",
      description: "Fragrant basmati rice tossed on a sizzling tawa with pav bhaji masala, crunchy bell peppers, and desi butter.",
      ingredients: "Basmati Rice, Bell Peppers, Tomatoes, Peas, Pav Bhaji Masala, Butter",
      price: 159,
      category: "North Indian, Biryani, Rice, Pure Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Special Aloo Paratha with Curd",
      description: "Crisp golden whole wheat flatbread stuffed with spiced mashed potatoes and butter, served with curd & pickle.",
      ingredients: "Whole Wheat Dough, Spiced Potatoes, Desi Ghee, Fresh Curd, Mixed Pickle",
      price: 129,
      category: "Paratha, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Paneer Stuffed Paratha",
      description: "Wholesome flatbread stuffed with spiced grated paneer, served with fresh churned butter and sweet curd.",
      ingredients: "Fresh Paneer, Wheat Flour, Green Chillies, Coriander, Desi Butter",
      price: 159,
      category: "Paratha, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Sev Potato Dahi Puri (SPDP)",
      description: "Crispy puris filled with potatoes, sweetened curd, tangy tamarind chutney, and loaded with fine nylon sev.",
      ingredients: "Crispy Puris, Boiled Potatoes, Sweetened Yogurt, Tamarind & Mint Chutneys, Sev",
      price: 119,
      category: "North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Chilled Masala Chaas (Spiced Buttermilk)",
      description: "Traditional refreshing curd drink infused with roasted cumin, rock salt, ginger, and fresh coriander.",
      ingredients: "Churned Yogurt, Roasted Jeera, Black Salt, Ginger, Green Chilli, Coriander",
      price: 49,
      category: "Beverages, Pure Veg",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "Mr & Mrs Idly": [
    {
      name: "Ghee Podi Thatte Idli (2 Pcs)",
      description: "Soft, fluffy Karnataka-style plate idlis smeared with aromatic gunpowder podi and generous pure desi ghee.",
      ingredients: "Fermented Rice & Urad Dal, Gunpowder Podi, Pure Ghee, Coconut Chutney",
      price: 119,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Crispy Medu Vada (2 Pcs) with Sambar",
      description: "Golden crunchy lentil fritters served piping hot with coconut chutney and tangy vegetable drumstick sambar.",
      ingredients: "Urad Dal, Peppercorns, Curry Leaves, Ginger, Fresh Coconut Chutney, Sambar",
      price: 99,
      category: "South Indian, Vada, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 0
    },
    {
      name: "Mysore Masala Dosa",
      description: "Crisp golden crepe layered with fiery red garlic-chili paste and filled with traditional spiced potato mash.",
      ingredients: "Fermented Dosa Batter, Red Garlic Chutney, Potato Masala, Butter, Chutneys",
      price: 149,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 15
    },
    {
      name: "Onion Rava Masala Dosa",
      description: "Lacy, crispy semolina crepe loaded with chopped onions, green chilies, cashews, and potato filling.",
      ingredients: "Rava, Rice Flour, Onions, Green Chillies, Cashews, Potato Masala",
      price: 139,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Kanchipuram Mini Idli Sambar Bowl",
      description: "14 bite-sized button idlis submerged in hot aromatic drumstick sambar with a spoonful of pure ghee.",
      ingredients: "Mini Rice Idlis, Toor Dal Sambar, Mustard Tempering, Desi Ghee",
      price: 109,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Malabar Parotta with Veg Kurma (2 Pcs)",
      description: "Flaky, multi-layered Kerala parottas paired with rich coconut-based spiced vegetable kurma gravy.",
      ingredients: "Layered Parotta, Coconut, Fennel, Mixed Vegetables, Curry Leaves",
      price: 159,
      category: "South Indian, Paratha, Pure Veg",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Mixed Vegetable Uttapam",
      description: "Thick, savory rice pancake topped with fresh tomatoes, onions, green chilies, carrots, and coriander.",
      ingredients: "Dosa Batter, Tomatoes, Onions, Green Chillies, Coriander, Ghee",
      price: 129,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "South Indian Curd Rice with Tadka",
      description: "Creamy, soothing seasoned yogurt rice tempered with mustard seeds, curry leaves, ginger, and pomegranate.",
      ingredients: "Basmati Rice, Fresh Curd, Mustard Seeds, Curry Leaves, Pomegranate",
      price: 119,
      category: "South Indian, Rice, Pure Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Authentic Kumbakonam Filter Coffee",
      description: "Traditional strong South Indian chicory decoction brewed fresh with frothy boiling whole milk.",
      ingredients: "Coffee Chicory Blend, Fresh Milk, Sugar",
      price: 59,
      category: "South Indian, Beverages, Pure Veg",
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],
  
  "Gayatri Bhel": [
    {
      name: "Sukha Bhel Special",
      description: "Crunchy puffed rice, roasted peanuts, nylon sev, boiled potatoes, onions, and authentic dry spice blend.",
      ingredients: "Murmura, Roasted Peanuts, Sev, Dry Masala Chutney, Lime Juice",
      price: 69,
      category: "Pure Veg, North Indian",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "SPDP (Sev Potato Dahi Puri)",
      description: "Crisp hollow puris filled with potatoes, moong, thick sweetened chilled yogurt, tamarind chutney, and sev.",
      ingredients: "Puris, Potatoes, Moong, Sweet Curd, Tamarind Chutney, Sev",
      price: 109,
      category: "Pure Veg, North Indian",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Ragda Pattice (2 Pcs)",
      description: "Crisp golden potato cutlets served smothered in hot white pea curry, tamarind, and spicy green chutney.",
      ingredients: "Potato Cutlets, White Peas Ragda, Tamarind Chutney, Green Chutney, Sev",
      price: 99,
      category: "Pure Veg, North Indian",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Authentic Kolhapuri Misal Pav",
      description: "Fiery sprouted moth bean curry topped with spicy farsan, onions, coriander, and served with soft pavs.",
      ingredients: "Sprouted Matki, Kolhapuri Rassa (Kat), Farsan, Onions, Lemon, Pav Buns",
      price: 129,
      category: "Pure Veg, North Indian",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Maharashtrian Kanda Poha",
      description: "Flattened rice tempered with mustard, soft onions, turmeric, crunchy roasted peanuts, and fresh lemon.",
      ingredients: "Flattened Rice (Poha), Onions, Mustard, Green Chillies, Peanuts, Coriander",
      price: 69,
      category: "Poha, Pure Veg",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Batata Vada (2 Pcs) with Chutney",
      description: "Mumbai-style spiced mashed potato balls dipped in gram flour batter and deep-fried to golden crispness.",
      ingredients: "Potatoes, Mustard Seeds, Curry Leaves, Besan Batter, Garlic Peanut Chutney",
      price: 79,
      category: "Vada, Pure Veg",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Pani Puri Deluxe (8 Pcs)",
      description: "Crisp semolina puris served with chilled spicy mint-coriander water, sweet tamarind water, and potato stuffing.",
      ingredients: "Sooji Puris, Mint Water, Meetha Pani, Ragda/Potato, Boondi",
      price: 79,
      category: "Pure Veg, North Indian",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Matki Bhel Special",
      description: "Wholesome and crunchy bhel featuring steamed sprouted matki beans, sev, coriander, and fresh lime juice.",
      ingredients: "Sprouted Matki, Murmura, Sev, Onions, Tomatoes, Chaat Masala",
      price: 89,
      category: "Pure Veg, Salad",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Pune Famous Mango Mastani Shake",
      description: "Thick, rich mango milkshake topped with a scoop of vanilla ice cream, dry fruits, and tutti frutti.",
      ingredients: "Alphonso Mango Pulp, Fresh Milk, Ice Cream, Cashews, Almonds, Tutti Frutti",
      price: 149,
      category: "Beverages, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    }
  ],

  "Upsouth": [
    {
      name: "Benne Dosa (Davangere Butter Dosa)",
      description: "Fluffy, melt-in-mouth artisanal dosa smeared with fresh white country butter, served with coconut chutney.",
      ingredients: "Fermented Batter, Fresh White Butter, Potato Palya, Chutney",
      price: 139,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Ghee Sambar Button Idlis (14 Pcs)",
      description: "Mini button idlis soaked in signature hot sambar with a generous drizzle of desi ghee and roasted podi.",
      ingredients: "Mini Rice Idlis, Signature Sambar, Pure Ghee, Podi Masala",
      price: 119,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Crispy Medu Vada Dip Sambar",
      description: "Golden crisp lentil vadas submerged in aromatic homemade lentil-vegetable broth with fresh coconut chutney.",
      ingredients: "Crispy Vadas, Toor Dal Sambar, Coconut Chutney",
      price: 99,
      category: "South Indian, Vada, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Rava Onion Ghee Dosa",
      description: "Golden crusted semolina dosa studded with caramelized onions, green chilies, and roasted cashews.",
      ingredients: "Rava Semolina, Rice Flour, Roasted Cashews, Onions, Ghee",
      price: 149,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Ghee Ven Pongal with Sambar & Chutney",
      description: "Traditional comforting rice and yellow lentil porridge tempered with black pepper, cumin, and fried cashews.",
      ingredients: "Raw Rice, Moong Dal, Desi Ghee, Cashews, Black Pepper, Ginger",
      price: 129,
      category: "South Indian, Khichdi, Pure Veg",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Gunpowder Mini Idli Poppers",
      description: "Crisp-tossed bite sized idlis coated in fiery podi spice mix and clarified butter.",
      ingredients: "Mini Idlis, Gunpowder Podi, Ghee, Curry Leaves",
      price: 109,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Tomato Onion Cheese Uttapam",
      description: "Thick South Indian pancake loaded with juicy ripe tomatoes, red onions, and melted mozzarella cheese.",
      ingredients: "Batter, Tomatoes, Onions, Cheese, Green Chillies, Coriander",
      price: 149,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Traditional South Indian Meal Box",
      description: "Sambar rice, curd rice, vegetable poriyal, mini vada, appalam, pickle, and sweet payasam dessert.",
      ingredients: "Sambar Rice, Curd Rice, Poriyal, Vada, Appalam, Payasam",
      price: 199,
      category: "South Indian, Rice, Pure Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 20
    },
    {
      name: "Upsouth Signature Filter Kaapi",
      description: "Aromatic, rich South Indian drip filter coffee with creamy froth and deep roasted flavor.",
      ingredients: "Filter Coffee Decoction, Hot Milk, Brown Sugar",
      price: 59,
      category: "South Indian, Beverages, Pure Veg",
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "Wok & Roll Chinese": [
    {
      name: "Veg Manchurian Dry (8 Pcs)",
      description: "Crispy deep-fried vegetable dumplings tossed in minced ginger, garlic, soy sauce, and scallions.",
      ingredients: "Minced Cabbage, Carrots, Ginger, Garlic, Soy Sauce, Spring Onions",
      price: 189,
      category: "Chinese, Manchurian, Pure Veg",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Paneer Chilli Gravy with Fried Rice Combo",
      description: "Fresh cottage cheese cubes in spicy chili garlic gravy paired with aromatic vegetable fried rice.",
      ingredients: "Paneer, Bell Peppers, Soy Sauce, Green Chillies, Basmati Rice, Veggies",
      price: 249,
      category: "Chinese, Manchurian, Rice, Pure Veg",
      image: "paneer_chilli_fried_rice.jpg",
      isTopDish: false,
      discount: 15
    },
    {
      name: "Triple Schezwan Chicken Fried Rice",
      description: "Wok-tossed spicy rice and noodles topped with fried noodles, egg, and fiery Schezwan chicken gravy.",
      ingredients: "Basmati Rice, Hakka Noodles, Chicken, Egg, Schezwan Sauce, Spring Onions",
      price: 279,
      category: "Chinese, Biryani, Rice, Noodles",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Crispy Veg Spring Rolls (6 Pcs)",
      description: "Golden-fried crunchy rolls stuffed with julienned cabbage, carrots, bell peppers, and glass noodles.",
      ingredients: "Spring Roll Wrappers, Cabbage, Carrots, Garlic, Sweet Chilli Dip",
      price: 169,
      category: "Chinese, Rolls & Wraps, Pure Veg",
      image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Steamed Chicken Momos (6 Pcs)",
      description: "Delicate steamed dumplings stuffed with minced seasoned chicken, scallions, and served with spicy dip.",
      ingredients: "Minced Chicken, Scallions, Garlic, Soy, Momo Chutney",
      price: 179,
      category: "Chinese, Dim Sum",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Singapore Style Curried Rice Noodles",
      description: "Thin rice vermicelli tossed with crisp bell peppers, mild yellow curry powder, and toasted sesame oil.",
      ingredients: "Rice Vermicelli, Bell Peppers, Cabbage, Curry Powder, Sesame Oil",
      price: 229,
      category: "Chinese, Noodles, Pure Veg",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Burnt Garlic Veg Fried Rice",
      description: "Fragrant basmati rice wok-tossed with golden caramelized garlic bits, green beans, and scallions.",
      ingredients: "Basmati Rice, Golden Garlic, French Beans, Carrots, Soy Sauce",
      price: 199,
      category: "Chinese, Rice, Pure Veg",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Drums of Heaven Chicken (6 Pcs)",
      description: "Crispy fried chicken lollipops glazed in spicy, sweet, and tangy Schezwan garlic reduction.",
      ingredients: "Chicken Lollipops, Schezwan Sauce, Garlic, Celery, Red Chillies",
      price: 269,
      category: "Chinese, Fast Food",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Chicken Hakka Noodles with Egg",
      description: "Stir-fried wheat noodles with tender chicken shreds, scrambled egg, and crunchy wok garden vegetables.",
      ingredients: "Noodles, Chicken Strips, Eggs, Cabbage, Bell Peppers, Soy Sauce",
      price: 239,
      category: "Chinese, Noodles",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    }
  ],

  "Golden Dragon": [
    {
      name: "Thai Red Curry with Steamed Rice",
      description: "Rich coconut milk curry infused with red chilies, galangal, lemongrass, kaffir lime, and exotic vegetables.",
      ingredients: "Red Curry Paste, Coconut Milk, Kaffir Lime, Bamboo Shoots, Jasmine Rice",
      price: 299,
      category: "Chinese, Rice, Pure Veg",
      image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Kung Pao Chicken with Peanuts",
      description: "Stir-fried diced chicken with crunchy roasted peanuts, dried Sichuan red chilies, and tangy soy sauce.",
      ingredients: "Chicken Breast, Roasted Peanuts, Sichuan Peppers, Scallions, Soy Glaze",
      price: 329,
      category: "Chinese, Asian",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Veg Pad Thai Noodles",
      description: "Authentic flat rice noodles stir-fried with firm tofu, bean sprouts, crushed peanuts, and tamarind glaze.",
      ingredients: "Rice Flat Noodles, Tofu, Peanuts, Bean Sprouts, Tamarind, Scallions",
      price: 269,
      category: "Chinese, Noodles, Pure Veg",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Dim Sum Platter (8 Pcs Assorted)",
      description: "Steamed crystal vegetable dumplings, sweet corn momos, and spinach-paneer parcels with dipping sauces.",
      ingredients: "Flour Skin, Exotic Veggies, Corn, Water Chestnuts, Chilli Oil",
      price: 299,
      category: "Chinese, Dim Sum, Pure Veg",
      image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Crispy Schezwan Paneer Wok",
      description: "Golden paneer cubes tossed in house-made fiery Schezwan chili paste, crunchy onions, and scallions.",
      ingredients: "Paneer, Schezwan Sauce, Bell Peppers, Onions, Ginger",
      price: 239,
      category: "Chinese, Manchurian, Pure Veg",
      image: "schezwan_paneer_wok.jpg",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Tom Yum Hot & Sour Soup",
      description: "Aromatic and zesty lemongrass broth with button mushrooms, tofu, red chilies, and fresh coriander.",
      ingredients: "Lemongrass, Galangal, Mushrooms, Tofu, Coriander, Lime Juice",
      price: 159,
      category: "Chinese, Pure Veg",
      image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Dragon Chicken Dry",
      description: "Tender chicken strips tossed with roasted cashew nuts, bell peppers, and chili plum reduction.",
      ingredients: "Chicken Strips, Cashews, Bell Peppers, Chilli Paste, Plum Sauce",
      price: 289,
      category: "Chinese, Asian",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Classic Egg & Veggie Fried Rice",
      description: "Fluffy wok-tossed long-grain rice with scrambled eggs, green beans, carrots, and light mushroom soy.",
      ingredients: "Long Grain Rice, Eggs, Carrots, Beans, Soy Sauce, Spring Onions",
      price: 219,
      category: "Chinese, Rice",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Honey Chili Crispy Potatoes",
      description: "Crisp potato fingers glazed in sweet honey chili reduction and sprinkled with roasted white sesame seeds.",
      ingredients: "Potato Strips, Honey, Red Chilli Flakes, Garlic, Sesame Seeds",
      price: 179,
      category: "Chinese, Pure Veg",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "The Chow Mein Place": [
    {
      name: "Chilli Garlic Egg Chow Mein",
      description: "Stir-fried yellow noodles tossed with scrambled egg, roasted garlic flakes, and spicy chili soy sauce.",
      ingredients: "Noodles, Eggs, Golden Garlic, Green Chillies, Cabbage, Soy",
      price: 149,
      category: "Noodles, Chinese",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Chicken Hakka Chow Mein",
      description: "Classic Kolkata-style street chow mein wok-fried with juicy shredded chicken, soy, and crunchy cabbage.",
      ingredients: "Egg Noodles, Shredded Chicken, Onions, Cabbage, Green Chillies, Soy Sauce",
      price: 189,
      category: "Noodles, Chinese",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Veg Manchurian Gravy with Chow Mein Combo",
      description: "Crispy vegetable balls in dark savoury gravy paired with wok-tossed street chow mein.",
      ingredients: "Veg Manchurian Balls, Thick Soy Gravy, Hakka Chow Mein, Spring Onions",
      price: 199,
      category: "Noodles, Manchurian, Chinese, Pure Veg",
      image: "manchurian_chowmein_combo.jpg",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Crispy Fried Veg Wontons (6 Pcs)",
      description: "Golden parcels stuffed with seasoned veggies and glass noodles, served with sweet chili sauce.",
      ingredients: "Wonton Pastry, Minced Veggies, Sweet Chilli Sauce",
      price: 139,
      category: "Chinese, Pure Veg",
      image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Paneer Schezwan Chow Mein",
      description: "Spicy street noodles tossed with marinated cottage cheese cubes, capsicum, and fiery Schezwan chili paste.",
      ingredients: "Noodles, Malai Paneer, Schezwan Paste, Bell Peppers, Onions",
      price: 169,
      category: "Noodles, Chinese, Pure Veg",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "American Chopsuey Deluxe",
      description: "Crispy fried noodles crowned with tangy sweet-and-sour vegetable sauce and a sunny side egg.",
      ingredients: "Crispy Noodles, Sweet & Sour Sauce, Bell Peppers, Pineapple, Fried Egg",
      price: 199,
      category: "Noodles, Chinese",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Hot & Sour Vegetable Soup",
      description: "Thick comforting broth loaded with shredded bamboo shoots, button mushrooms, tofu, and crushed black pepper.",
      ingredients: "Vegetable Broth, Mushrooms, Tofu, Vinegar, Black Pepper",
      price: 99,
      category: "Chinese, Pure Veg",
      image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Double Egg Chicken Chow Mein",
      description: "Extra loaded street chow mein with twin eggs and succulent roasted chicken shreds.",
      ingredients: "Noodles, 2 Farm Eggs, Spiced Chicken, Soy Sauce, Green Chillies",
      price: 209,
      category: "Noodles, Chinese",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Crispy Chilli Baby Corn & Mushroom",
      description: "Batter-fried tender baby corn and fresh mushrooms tossed with garlic, green chilies, and scallions.",
      ingredients: "Baby Corn, Button Mushrooms, Garlic, Chillies, Dark Soy",
      price: 179,
      category: "Chinese, Pure Veg",
      image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "Truffle Pizza Presto": [
    {
      name: "Margherita Basilico Pizza (10\")",
      description: "San Marzano tomato sauce, fresh buffalo mozzarella, extra virgin olive oil, and sweet garden basil.",
      ingredients: "Italian Flour Crust, Buffalo Mozzarella, San Marzano Tomatoes, Basil, Olive Oil",
      price: 329,
      category: "Pizza, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Four Cheese Quattro Formaggi Pizza",
      description: "Gourmet mozzarella, aged parmesan, gorgonzola blue cheese, and creamy ricotta on sourdough crust.",
      ingredients: "Sourdough Base, Mozzarella, Parmesan, Gorgonzola, Ricotta, Herbs",
      price: 459,
      category: "Pizza, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Peri Peri Paneer Supreme Pizza",
      description: "Spiced peri-peri marinated paneer cubes, red paprika, grilled onions, and bell peppers.",
      ingredients: "Pizza Crust, Peri Peri Paneer, Red Paprika, Mozzarella, Capsicum",
      price: 399,
      category: "Pizza, Pure Veg",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Spicy Pepperoni & Herb Artisan Pizza",
      description: "Imported smoky cured pepperoni slices, stringy mozzarella, and dried oregano on crisp thin crust.",
      ingredients: "Thin Crust, Pepperoni Slices, Mozzarella Cheese, Oregano, Tomato Sauce",
      price: 489,
      category: "Pizza, Italian",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Pesto Genovese Penne Pasta",
      description: "Penne rigate tossed in aromatic fresh basil-pine nut pesto with parmesan cheese and cherry tomatoes.",
      ingredients: "Penne Pasta, Fresh Basil, Pine Nuts, Extra Virgin Olive Oil, Parmesan, Cherry Tomatoes",
      price: 349,
      category: "Pasta, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Creamy Wild Mushroom Truffle Pasta",
      description: "Tagliatelle pasta in decadent black truffle cream sauce with button and shiitake mushrooms.",
      ingredients: "Tagliatelle, Black Truffle Oil, Shiitake Mushrooms, Heavy Cream, Garlic",
      price: 389,
      category: "Pasta, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1621996346565-e3adc644d942?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Stuffed Cheesy Garlic Bread Loaf",
      description: "Freshly baked crusty bread infused with garlic butter and stuffed with melting mozzarella.",
      ingredients: "Artisan Bread, Garlic Herb Butter, Mozzarella Cheese, Parsley",
      price: 179,
      category: "Pizza, Fast Food, Pure Veg",
      image: "stuffed_garlic_loaf.jpg",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Burrata Caprese Salad",
      description: "Fresh creamy burrata cheese ball on a bed of heirloom tomatoes, basil, and aged balsamic glaze.",
      ingredients: "Italian Burrata, Heirloom Tomatoes, Sweet Basil, Extra Virgin Olive Oil, Balsamic Reduction",
      price: 279,
      category: "Salad, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1592417817098-8f3d69109853?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Classic Venetian Tiramisu",
      description: "Espresso-soaked savoiardi ladyfingers layered with rich mascarpone cream and dusted with dark cocoa.",
      ingredients: "Mascarpone Cheese, Espresso Coffee, Ladyfingers, Dark Cocoa Powder",
      price: 229,
      category: "Desserts, Cakes, Pastries, Pure Veg",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    }
  ],

  "Pasta Palace & Pizza": [
    {
      name: "Penne Arrabbiata Spicy Red Sauce",
      description: "Al dente penne in fiery tomato-garlic sauce with red chili flakes, olive oil, and fresh basil.",
      ingredients: "Penne Pasta, San Marzano Tomatoes, Garlic, Red Chilli Flakes, Basil, Parmesan",
      price: 289,
      category: "Pasta, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Classic Lasagna Rustica",
      description: "Oven-baked layered pasta sheets with rich tomato vegetable ragu, creamy bechamel, and golden mozzarella.",
      ingredients: "Lasagna Sheets, Vegetable Ragu, Bechamel Sauce, Mozzarella, Herbs",
      price: 369,
      category: "Pasta, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1621996346565-e3adc644d942?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Farmhouse Garden Fresh Pizza (10\")",
      description: "Crisp crust loaded with sweet corn, black olives, red onions, mushrooms, and bell peppers.",
      ingredients: "Pizza Crust, Mozzarella, Sweet Corn, Black Olives, Mushrooms, Capsicum",
      price: 349,
      category: "Pizza, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Cheesy Jalapeno Garlic Loaf",
      description: "Warm sourdough baguette baked with garlic herb butter, cheddar, and spicy pickled jalapenos.",
      ingredients: "Baguette, Garlic Butter, Cheddar, Mozzarella, Jalapenos",
      price: 159,
      category: "Pizza, Fast Food, Pure Veg",
      image: "jalapeno_garlic_loaf.jpg",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Creamy Pink Sauce Macaroni",
      description: "Macaroni pasta coated in a blend of rich heavy cream and tangy marinara with grilled vegetables.",
      ingredients: "Macaroni, Marinara Sauce, Cooking Cream, Mozzarella, Bell Peppers",
      price: 299,
      category: "Pasta, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Chicken Bolognese Spaghetti",
      description: "Spaghetti tossed with slow-simmered minced chicken tomato ragout, rosemary, and grated parmesan.",
      ingredients: "Spaghetti, Minced Chicken Ragu, Tomatoes, Rosemary, Parmesan Cheese",
      price: 379,
      category: "Pasta, Italian",
      image: "https://images.unsplash.com/photo-1621996346565-e3adc644d942?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Basil Pesto Fusilli with Sundried Tomatoes",
      description: "Spiral fusilli pasta tossed with fragrant basil pesto, black olives, and sweet sundried tomatoes.",
      ingredients: "Fusilli, Basil Pesto, Sundried Tomatoes, Olives, Parmesan",
      price: 329,
      category: "Pasta, Italian, Pure Veg",
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Crispy Caesar Salad with Herb Croutons",
      description: "Crisp romaine lettuce tossed in creamy parmesan dressing with toasted garlic herb croutons.",
      ingredients: "Romaine Lettuce, Parmesan Shavings, Garlic Croutons, Caesar Dressing",
      price: 219,
      category: "Salad, Pure Veg",
      image: "https://images.unsplash.com/photo-1592417817098-8f3d69109853?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Decadent Chocolate Lava Cake",
      description: "Warm molten chocolate center encased in rich baked chocolate cake, served with dark chocolate drizzle.",
      ingredients: "Belgian Dark Chocolate, Butter, Cocoa, Vanilla, Icing Sugar",
      price: 169,
      category: "Desserts, Cakes, Pastries, Pure Veg",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    }
  ],

  "Biryani House": [
    {
      name: "Hyderabadi Mutton Dum Biryani",
      description: "Succulent tender mutton pieces slow-cooked with aged fragrant basmati rice, mint, and pure saffron.",
      ingredients: "Prime Mutton, Aged Basmati Rice, Saffron Milk, Fried Onions (Birista), Ghee",
      price: 429,
      category: "Biryani, Rice, North Indian",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Paneer Tikka Dum Biryani",
      description: "Charcoal-grilled spiced paneer cubes layered with aromatic saffron basmati rice and golden fried onions.",
      ingredients: "Paneer Tikka, Basmati Rice, Mint, Biryani Spices, Desi Ghee",
      price: 299,
      category: "Biryani, Rice, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Chicken Tikka Dum Biryani",
      description: "Smoky tandoori chicken tikka chunks cooked in a fragrant sealed dum pot with basmati rice.",
      ingredients: "Tandoori Chicken Tikka, Long Grain Rice, Saffron, Rose Water, Ghee",
      price: 349,
      category: "Biryani, Rice, North Indian",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Murgh Makhani Butter Chicken",
      description: "Tandoori chicken cooked in velvety, mildly spiced tomato, fresh butter, and cashew nut gravy.",
      ingredients: "Tandoor Roasted Chicken, Cream, Fresh Butter, Cashew Paste, Kasuri Methi",
      price: 329,
      category: "North Indian, Mughlai",
      image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Shahi Paneer Butter Masala",
      description: "Soft cottage cheese cubes simmered in rich creamy tomato and melon seed gravy with a hint of cardamom.",
      ingredients: "Malai Paneer, Tomatoes, Cashew Cream, Cardamom, Kasuri Methi, Butter",
      price: 289,
      category: "North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Garlic Butter Naan (2 Pcs)",
      description: "Clay-oven baked leavened flatbread topped with minced garlic, butter, and freshly chopped coriander.",
      ingredients: "Refined Flour, Minced Garlic, Fresh Butter, Coriander",
      price: 89,
      category: "Paratha, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Egg Dum Biryani (2 Eggs)",
      description: "Golden-fried boiled farm eggs infused with biryani spices and layered with fragrant basmati rice.",
      ingredients: "Farm Eggs, Basmati Rice, Saffron, Fried Onions, Mint",
      price: 259,
      category: "Biryani, Rice, North Indian",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Lucknowi Murgh Biryani Combo",
      description: "Aromatic Awadhi chicken biryani served with spicy Mirchi Ka Salan and creamy boondi raita.",
      ingredients: "Awadhi Chicken Biryani, Mirchi Ka Salan, Boondi Raita, Roasted Papad",
      price: 379,
      category: "Biryani, Rice, North Indian",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 15
    },
    {
      name: "Royal Shahi Tukda with Rabdi",
      description: "Golden fried bread crisps soaked in saffron sugar syrup and topped with thick pistachio rabdi.",
      ingredients: "Crisp Bread, Rabdi, Saffron, Pistachios, Cardamom Syrup",
      price: 149,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "Behrouz Biryani": [
    {
      name: "Zaikedaar Paneer Dum Biryani",
      description: "Marinated cottage cheese cubes slow-cooked with saffron, caramelized onions, and royal Persian spices.",
      ingredients: "Paneer, Saffron, Long Grain Basmati, Fried Onions, Rose Water, Ghee",
      price: 369,
      category: "Biryani, Rice, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Dum Gosht Royal Mutton Biryani",
      description: "Fork-tender cuts of prime mutton marinated in rich Awadhi spices and layered with fragrant basmati rice.",
      ingredients: "Prime Mutton, Royal Biryani Masala, Saffron, Kewra, Desi Ghee",
      price: 499,
      category: "Biryani, Rice, North Indian",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Subz-e-Falz Vegetable Biryani",
      description: "Wholesome seasonal vegetables and paneer cooked with fragrant Persian spices and rose water essence.",
      ingredients: "Carrots, Cauliflower, French Beans, Paneer, Basmati Rice, Saffron",
      price: 299,
      category: "Biryani, Rice, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Murgh Kefta Kebabs (6 Pcs)",
      description: "Spiced minced chicken skewers char-grilled to perfection, served with mint chutney and pickled onions.",
      ingredients: "Minced Chicken, Green Chillies, Ginger, Spices, Mint Dip",
      price: 289,
      category: "North Indian, Fast Food",
      image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Paneer Rogan Josh",
      description: "Cottage cheese cubes simmered in a Kashmiri spiced aromatic red gravy with fennel and dry ginger.",
      ingredients: "Fresh Paneer, Kashmiri Red Chillies, Fennel Powder, Ginger, Desi Ghee",
      price: 319,
      category: "North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Royal Raan-e-Murgh Roast",
      description: "Whole chicken leg marinated overnight in royal saffron cream and tandoor-roasted to juicy perfection.",
      ingredients: "Chicken Leg, Saffron, Hung Curd, Cardamom, Tandoori Masala",
      price: 399,
      category: "North Indian, Mughlai",
      image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Kesar Pista Royal Falooda",
      description: "Layered beverage with rose syrup, falooda vermicelli, basil seeds, saffron rabdi, and pista ice cream.",
      ingredients: "Rose Syrup, Sabja Seeds, Vermicelli, Saffron Rabdi, Pista Ice Cream",
      price: 179,
      category: "Beverages, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Shahi Gulab Jamun (4 Pcs)",
      description: "Soft melt-in-mouth milk dumplings soaked in warm cardamom-flavored rose sugar syrup.",
      ingredients: "Mawa Khoya, Paneer, Cardamom, Rose Sugar Syrup, Pistachios",
      price: 129,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Lazeez Bhuna Paneer Biryani",
      description: "Pan-roasted spicy paneer masala layered between fragrant dum-cooked basmati rice and brown onions.",
      ingredients: "Bhuna Paneer, Saffron Rice, Mint, Birista, Pure Cow Ghee",
      price: 349,
      category: "Biryani, Rice, North Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    }
  ],

  "Burger Bistro": [
    {
      name: "Crispy Fried Chicken Burger",
      description: "Extra crunchy buttermilk fried chicken breast, coleslaw, dill pickles, and chipotle mayo in a brioche bun.",
      ingredients: "Buttermilk Chicken Breast, Brioche Bun, Coleslaw, Dill Pickles, Chipotle Mayo",
      price: 219,
      category: "Burgers, Fast Food",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Smoky BBQ Bacon Cheeseburger",
      description: "Flame-grilled juicy patty with smoked bacon, melted sharp cheddar, and sweet hickory barbecue glaze.",
      ingredients: "Grilled Patty, Smoked Bacon, Cheddar Cheese, BBQ Sauce, Crispy Onions",
      price: 259,
      category: "Burgers, Fast Food",
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Paneer Crunch Supreme Burger",
      description: "Crispy spiced cottage cheese patty topped with tandoori mayo, onion rings, and crisp iceberg lettuce.",
      ingredients: "Crispy Paneer Patty, Tandoori Mayo, Lettuce, Onions, Toasted Bun",
      price: 189,
      category: "Burgers, Fast Food, Pure Veg",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Loaded Cheesy Bacon Fries",
      description: "Golden french fries drenched in warm cheddar cheese sauce, pickled jalapenos, and bacon bits.",
      ingredients: "Potato Fries, Cheddar Cheese Sauce, Crispy Bacon, Jalapenos",
      price: 169,
      category: "Fast Food, Pure Veg",
      image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Crispy Peri Peri Fries Basket",
      description: "Hot golden potato fries tossed in spicy African bird's eye chili seasoning with garlic mayo dip.",
      ingredients: "Potatoes, Peri Peri Spice Mix, Garlic Mayo",
      price: 99,
      category: "Fast Food, Pure Veg",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Truffle Mushroom Swiss Burger",
      description: "Grilled patty smothered with sauteed mushrooms, melted swiss cheese, and garlic truffle aioli.",
      ingredients: "Patty, Sauteed Mushrooms, Swiss Cheese, Truffle Aioli, Brioche Bun",
      price: 239,
      category: "Burgers, Fast Food",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Salted Caramel Thick Milkshake",
      description: "Rich vanilla ice cream blended with homemade salted butter caramel and crowned with whipped cream.",
      ingredients: "Vanilla Ice Cream, Salted Caramel Sauce, Whole Milk, Whipped Cream",
      price: 149,
      category: "Beverages, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Golden Beer Battered Onion Rings",
      description: "Thick cut sweet onion rings in crispy golden batter, served with spicy garlic aioli dip.",
      ingredients: "Sweet Onions, Crispy Batter, Garlic Aioli, Paprika",
      price: 129,
      category: "Fast Food, Pure Veg",
      image: "https://images.unsplash.com/photo-1639024471285-05c285ac148c?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Oreo Overload Chocolate Thickshake",
      description: "Decadent blend of crushed Oreo cookies, chocolate ice cream, and dark chocolate fudge sauce.",
      ingredients: "Oreo Cookies, Chocolate Ice Cream, Dark Cocoa, Milk, Choco Chips",
      price: 159,
      category: "Beverages, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    }
  ],

  "Sandwich Express": [
    {
      name: "Bombay Masala Toast Sandwich",
      description: "Toasted bread layered with spiced boiled potatoes, beets, cucumbers, mint chutney, and sev.",
      ingredients: "White Bread, Spiced Potatoes, Beetroot, Cucumber, Mint Chutney, Butter, Sev",
      price: 109,
      category: "Sandwich, Pure Veg, North Indian",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Paneer Tikka Grilled Sandwich",
      description: "Grilled multi-grain bread filled with tandoori spiced paneer, onions, capsicum, and mozzarella cheese.",
      ingredients: "Multigrain Bread, Paneer Tikka, Mozzarella, Mint Mayo, Bell Peppers",
      price: 149,
      category: "Sandwich, Pure Veg",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Chicken Tikka Melt Sub",
      description: "Toasted submarine roll stuffed with shredded roast chicken, melted mozzarella, and chipotle sauce.",
      ingredients: "Submarine Roll, Chicken Tikka, Melted Cheese, Chipotle Mayo, Onions",
      price: 179,
      category: "Sandwich, Fast Food",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Corn & Spinach Cheese Panini",
      description: "Pressed Italian panini with creamy sweet corn, sautéed spinach, garlic, and melted mozzarella.",
      ingredients: "Panini Bread, Sweet Corn, Baby Spinach, White Sauce, Mozzarella",
      price: 139,
      category: "Sandwich, Pure Veg",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Triple Decker Veggie Club Sandwich",
      description: "Three layers of toasted bread packed with fresh vegetables, cheese slices, coleslaw, and herb mayo.",
      ingredients: "Toasted Bread, Tomatoes, Cucumber, Lettuce, Cheese Slice, Coleslaw",
      price: 159,
      category: "Sandwich, Pure Veg",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Nutella Banana Toasted Sandwich",
      description: "Warm crisp toast dripping with rich hazelnut Nutella and fresh caramelized banana slices.",
      ingredients: "Brioche Toast, Nutella Hazelnut Spread, Fresh Bananas, Butter",
      price: 119,
      category: "Sandwich, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Crispy Herb Seasoned French Fries",
      description: "Golden crispy potato fries dusted with oregano, thyme, rosemary, and sea salt.",
      ingredients: "Potatoes, Mixed Italian Herbs, Sea Salt, Ketchup",
      price: 89,
      category: "Fast Food, Pure Veg",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Classic Cold Coffee with Ice Cream",
      description: "Creamy espresso milkshake topped with a scoop of rich vanilla ice cream and chocolate drizzle.",
      ingredients: "Espresso, Chilled Milk, Vanilla Ice Cream, Chocolate Sauce",
      price: 99,
      category: "Beverages, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Cheese Garlic Toasties (4 Pcs)",
      description: "Crisp baguette slices generously brushed with roasted garlic butter and melted golden cheddar.",
      ingredients: "Baguette Slices, Garlic Butter, Cheddar & Mozzarella, Parsley",
      price: 99,
      category: "Sandwich, Pure Veg",
      image: "cheese_garlic_toasties.jpg",
      isTopDish: false,
      discount: 0
    }
  ],

  "Dessert Junction": [
    {
      name: "Nutella Overload Waffle",
      description: "Freshly baked crispy golden waffle smothered in premium Nutella, chocolate fudge, and roasted almond flakes.",
      ingredients: "Waffle Batter, Nutella, Roasted Almonds, Choco Chips, Whipped Cream",
      price: 189,
      category: "Waffle, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Red Velvet Lava Cake",
      description: "Velvety crimson sponge with a gooey white chocolate molten center, dusted with fine icing sugar.",
      ingredients: "Red Velvet Cocoa Cake, White Chocolate Ganache, Icing Sugar, Butter",
      price: 169,
      category: "Cakes, Pastries, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Death By Chocolate Sundae",
      description: "Triple chocolate ice cream, warm fudge brownie chunks, chocolate fudge sauce, and whipped cream.",
      ingredients: "Chocolate Ice Cream, Fudgy Brownie, Hot Fudge, Choco Chips",
      price: 199,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Fresh Strawberry Pancake Stack",
      description: "Three fluffy buttermilk pancakes layered with fresh strawberry compote, whipped cream, and maple syrup.",
      ingredients: "Pancakes, Strawberry Compote, Pure Maple Syrup, Cream",
      price: 179,
      category: "Desserts, Waffle, Pure Veg",
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Lotus Biscoff Pastry Slice",
      description: "Layered sponge filled with caramelized Biscoff spread, cream cheese, and crushed speculoos biscuits.",
      ingredients: "Sponge Cake, Lotus Biscoff Spread, Biscoff Biscuits, Cream Cheese",
      price: 149,
      category: "Pastries, Cakes, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "New York Baked Blueberry Cheesecake",
      description: "Rich and creamy baked cream cheese on a graham cracker butter crust with tangy blueberry puree.",
      ingredients: "Cream Cheese, Graham Cracker Crust, Blueberries, Sour Cream",
      price: 189,
      category: "Cakes, Pastries, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Sizzling Choco Brownie with Vanilla Scoop",
      description: "Warm walnut brownie on a smoking hot sizzler plate topped with vanilla ice cream and hot chocolate sauce.",
      ingredients: "Walnut Brownie, Vanilla Ice Cream, Hot Chocolate Ganache, Sizzler Plate",
      price: 179,
      category: "Cakes, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Mango Cream Dessert Bowl",
      description: "Fresh sweet Alphonso mango cubes layered with rich whipped cream, condensed milk, and pistachios.",
      ingredients: "Alphonso Mangoes, Heavy Cream, Condensed Milk, Pistachio Slivers",
      price: 169,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Thick Belgian Hot Chocolate",
      description: "Rich melted dark chocolate drink topped with mini marshmallows and a dusting of cinnamon powder.",
      ingredients: "Belgian Dark Chocolate, Steamed Milk, Marshmallows, Cinnamon",
      price: 129,
      category: "Beverages, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "Baskin Robbins": [
    {
      name: "Alphonso Gold Ice Cream (Double Scoop)",
      description: "Pure Alphonso mango pulp infused in velvety churned dairy ice cream with sweet mango ripples.",
      ingredients: "Alphonso Mango Pulp, Cream, Milk, Natural Flavors",
      price: 159,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Cotton Candy Fun Cone Scoop",
      description: "Whimsical swirl of pink and purple sweet spun-sugar flavored ice cream served in a crisp waffle cone.",
      ingredients: "Cotton Candy Flavoring, Milk Cream, Crispy Waffle Cone",
      price: 119,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Belgian Dark Chocolate Ice Cream",
      description: "Intense 70% dark Belgian cocoa ice cream with bittersweet chocolate curls and cocoa nibs.",
      ingredients: "Belgian Dark Cocoa, Dark Chocolate Curls, Churned Cream",
      price: 149,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Roasted California Almond Scoop",
      description: "Crunchy slow-roasted California almonds folded into creamy buttery almond ice cream.",
      ingredients: "Roasted Almonds, Butter Almond Ice Cream, Pure Milk",
      price: 139,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Bavarian Chocolate Thickshake",
      description: "Ultra-thick gourmet shake made with Bavarian chocolate ice cream and rich dark chocolate fudge.",
      ingredients: "Bavarian Chocolate Ice Cream, Dark Fudge, Whole Milk",
      price: 179,
      category: "Beverages, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 15
    },
    {
      name: "Banana Split Deluxe Ice Cream Sundae",
      description: "Split fresh banana topped with scoops of vanilla, chocolate, and strawberry ice cream, nuts, and cherries.",
      ingredients: "Fresh Banana, 3 Ice Cream Scoops, Chocolate Sauce, Cherries, Crushed Nuts",
      price: 229,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Pralines 'N Cream Scoop",
      description: "Caramel-coated pecan pralines suspended in rich sweet cream ice cream with decadent caramel ribbon.",
      ingredients: "Pecan Pralines, Caramel Swirl, Sweet Cream Base",
      price: 149,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Red Velvet Ice Cream Cake Slice",
      description: "Layer of soft red velvet sponge cake combined with vanilla ice cream and cream cheese frosting.",
      ingredients: "Red Velvet Sponge, Vanilla Ice Cream, Cream Cheese Frosting",
      price: 199,
      category: "Cakes, Pastries, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Butterscotch Ribbon Ice Cream Tub (450ml)",
      description: "Classic golden butterscotch crunch with swirls of sweet caramel ribbon in a takeaway tub.",
      ingredients: "Butterscotch Crunch, Caramel Ribbon, Churned Milk Cream",
      price: 289,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "Anna's South Indian": [
    {
      name: "Ghee Podi Masala Dosa",
      description: "Crisp golden crepe smeared with spicy aromatic gunpowder podi, pure desi ghee, and spiced potato masala.",
      ingredients: "Fermented Dosa Batter, Gunpowder Podi, Ghee, Spiced Potato Mash, Chutneys",
      price: 149,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Steamed Rice Idli (4 Pcs) with Chutneys",
      description: "Pillowy soft steamed rice cakes served with coconut chutney, tomato chutney, and piping hot sambar.",
      ingredients: "Rice, Urad Dal, Coconut Chutney, Tomato Chutney, Sambar",
      price: 89,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 0
    },
    {
      name: "Crispy Onion Rava Dosa",
      description: "Fragrant crispy semolina crepe studded with caramelized onions, green chilies, and cumin seeds.",
      ingredients: "Rava, Rice Flour, Onions, Green Chillies, Cumin, Coconut Chutney",
      price: 139,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Rava Upma with Coconut Chutney",
      description: "Roasted semolina cooked with mustard seeds, curry leaves, ginger, cashews, and pure cow ghee.",
      ingredients: "Semolina (Sooji), Mustard, Curry Leaves, Ginger, Cashews, Desi Ghee",
      price: 79,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Sambar Vada Dip Bowl (2 Pcs)",
      description: "Crisp lentil vadas submerged in piping hot spiced lentil and vegetable stew with a dollop of ghee.",
      ingredients: "Medu Vadas, Vegetable Sambar, Desi Ghee, Coriander",
      price: 99,
      category: "South Indian, Vada, Pure Veg",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Mysore Ghee Roast Dosa",
      description: "Golden crepe roasted in generous ghee with zesty Mysore chili garlic paste and spiced potato filling.",
      ingredients: "Dosa Batter, Mysore Red Chutney, Potato Palya, Desi Ghee",
      price: 159,
      category: "South Indian, Pure Veg",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 15
    },
    {
      name: "Chettinad Veg Curry with Malabar Parotta (2 Pcs)",
      description: "Flaky layered Kerala parottas paired with fiery freshly ground Chettinad vegetable gravy.",
      ingredients: "Layered Parottas, Chettinad Spiced Veg Curry, Coconut, Star Anise",
      price: 189,
      category: "South Indian, Paratha, Pure Veg",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Authentic Madras Filter Coffee",
      description: "Rich, aromatic chicory decoction brewed fresh with hot frothy milk in traditional brass dabarah.",
      ingredients: "Filter Coffee Blend, Fresh Whole Milk, Sugar",
      price: 49,
      category: "South Indian, Beverages, Pure Veg",
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Sweet Ghee Sakkarai Pongal",
      description: "Traditional festival dessert of rice and yellow moong dal cooked in organic jaggery, ghee, and roasted cashews.",
      ingredients: "Rice, Moong Dal, Organic Jaggery, Desi Ghee, Cashews, Cardamom",
      price: 99,
      category: "South Indian, Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "Gourmet Rolls & Wraps": [
    {
      name: "Paneer Makhani Kathi Roll",
      description: "Charcoal-grilled cottage cheese cubes tossed in rich makhani gravy wrapped in a layered paratha.",
      ingredients: "Paneer Tikka, Makhani Gravy, Layered Paratha, Onions, Chaat Masala",
      price: 149,
      category: "Rolls & Wraps, Pure Veg, North Indian",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Authentic Classic Chicken Shawarma Wrap",
      description: "Thinly sliced spit-roasted spiced chicken, garlic toum sauce, and pickled cucumbers in warm flatbread.",
      ingredients: "Roasted Spiced Chicken, Garlic Toum Sauce, Pickled Cucumbers, Kubboos Bread",
      price: 169,
      category: "Shawarma, Rolls & Wraps",
      image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Double Egg Cheese Kathi Roll",
      description: "Flaky paratha lined with double farm eggs, melted cheddar cheese, sliced red onions, and chaat masala.",
      ingredients: "2 Farm Eggs, Paratha, Cheddar Cheese, Red Onions, Mint Chutney",
      price: 129,
      category: "Rolls & Wraps, Fast Food",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Falafel & Creamy Hummus Tahini Wrap",
      description: "Crispy golden chickpea patties, Mediterranean hummus, fresh lettuce, and tahini sauce in pita bread.",
      ingredients: "Chickpea Falafel, Garlic Hummus, Tahini, Pickled Veggies, Pita Bread",
      price: 139,
      category: "Rolls & Wraps, Shawarma, Pure Veg",
      image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Spicy Crispy Chicken Zinger Wrap",
      description: "Deep-fried crunchy chicken tenders wrapped with crisp lettuce, pickled jalapenos, and spicy ranch sauce.",
      ingredients: "Crispy Chicken Tenders, Tortilla Wrap, Jalapenos, Lettuce, Spicy Ranch",
      price: 179,
      category: "Rolls & Wraps, Fast Food",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Mutton Seekh Kebab Roomali Roll",
      description: "Tender char-grilled minced mutton seekh wrapped in paper-thin roomali roti with mint chutney.",
      ingredients: "Mutton Seekh Kebab, Roomali Roti, Sliced Onions, Mint Chutney",
      price: 219,
      category: "Rolls & Wraps, North Indian",
      image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Veggie Delight Corn & Cheese Wrap",
      description: "Sauteed sweet corn, crunchy capsicum, and melted cheddar wrapped in a toasted whole wheat tortilla.",
      ingredients: "Sweet Corn, Capsicum, Cheddar Cheese, Chipotle Mayo, Wheat Tortilla",
      price: 129,
      category: "Rolls & Wraps, Pure Veg",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Peri Peri Crinkle Cut Fries",
      description: "Crispy seasoned crinkle fries with a generous dusting of spicy peri peri seasoning.",
      ingredients: "Potatoes, Peri Peri Seasoning, Herb Dip",
      price: 89,
      category: "Fast Food, Pure Veg",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Fresh Mint Lemonade Mojito",
      description: "Chilled sparkling beverage with crushed mint leaves, fresh lime juice, and a dash of rock salt.",
      ingredients: "Fresh Mint, Lemon Juice, Sparkling Soda, Sugar Syrup, Rock Salt",
      price: 79,
      category: "Beverages, Pure Veg",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ],

  "Khichdi Express": [
    {
      name: "Palak Paneer Desi Ghee Khichdi",
      description: "Nutritious spinach puree and fresh cottage cheese cubes cooked with rice, lentils, and pure cow ghee.",
      ingredients: "Fresh Palak Puree, Malai Paneer, Moong Dal, Basmati Rice, Desi Ghee, Garlic",
      price: 189,
      category: "Khichdi, Pure Veg, Rice",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 10
    },
    {
      name: "Panchratna 5-Dal Royal Khichdi",
      description: "Healthy blend of five protein-rich lentils and basmati rice tempered with cumin, asafoetida, and ghee.",
      ingredients: "Moong, Toor, Chana, Masoor, Urad Dal, Basmati Rice, Desi Ghee, Jeera",
      price: 179,
      category: "Khichdi, Pure Veg, Rice",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: true,
      discount: 15
    },
    {
      name: "Masala Vegetable Tadka Khichdi",
      description: "Aromatic spiced khichdi packed with green peas, carrots, cauliflower, and sizzling garlic tadka.",
      ingredients: "Green Peas, Carrots, Cauliflower, Moong Dal, Rice, Garlic Tadka",
      price: 169,
      category: "Khichdi, Pure Veg, Rice",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Gujarati Vagheli Khichdi with Kadhi Combo",
      description: "Classic yellow khichdi served with sweet and tangy Gujarati yogurt-gram flour kadhi and pickle.",
      ingredients: "Rice, Moong Dal, Turmeric, Gujarati Sweet Kadhi, Mango Pickle",
      price: 199,
      category: "Khichdi, Pure Veg, Rice",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Dal Makhani Comfort Khichdi Bowl",
      description: "Slow-cooked black urad lentils and kidney beans fused with rice, butter, and mild cooking cream.",
      ingredients: "Black Urad Dal, Rajma, Basmati Rice, Fresh Butter, Cream",
      price: 189,
      category: "Khichdi, Pure Veg, Rice",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 10
    },
    {
      name: "Lehsuni Tadkewali Moong Dal Khichdi",
      description: "Comforting yellow moong dal and rice topped with a double sizzling brown garlic and red chili tadka.",
      ingredients: "Yellow Moong Dal, Rice, Browned Garlic Slices, Dry Red Chillies, Desi Ghee",
      price: 159,
      category: "Khichdi, Pure Veg, Rice",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Curd Rice with South Indian Tempering",
      description: "Soothing seasoned yogurt rice tempered with mustard seeds, ginger, curry leaves, and green chilies.",
      ingredients: "Rice, Fresh Curd, Mustard Seeds, Ginger, Curry Leaves, Pomegranate",
      price: 129,
      category: "Rice, Pure Veg, South Indian",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Boondi Raita & Roasted Papad Platter",
      description: "Chilled spiced boondi yogurt dip served with crisp roasted urad dal papad.",
      ingredients: "Yogurt, Crispy Boondi, Roasted Cumin, Black Salt, Urad Papad",
      price: 69,
      category: "Pure Veg, Salad",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    },
    {
      name: "Desi Ghee Hot Gulab Jamun (2 Pcs)",
      description: "Traditional melt-in-mouth milk dumplings fried in pure desi ghee and steeped in warm cardamom syrup.",
      ingredients: "Khoya Mawa, Desi Ghee, Saffron Cardamom Syrup",
      price: 79,
      category: "Desserts, Pure Veg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80",
      isTopDish: false,
      discount: 0
    }
  ]
};

async function populate() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ DB Connected to MongoDB");

    const restaurants = await RestaurantModel.find({});
    console.log(`Found ${restaurants.length} restaurants in database.`);

    let totalAdded = 0;
    let totalUpdated = 0;

    for (const rest of restaurants) {
      console.log(`\nProcessing Restaurant: "${rest.name}" (ID: ${rest._id})`);

      const existingFoods = await FoodModel.find({
        $or: [
          { restaurantId: rest._id },
          { restaurantName: rest.name }
        ]
      });

      for (const ef of existingFoods) {
        let changed = false;
        if (!ef.restaurantId || ef.restaurantId.toString() !== rest._id.toString()) {
          ef.restaurantId = rest._id;
          changed = true;
        }
        if (!ef.restaurantName || ef.restaurantName !== rest.name) {
          ef.restaurantName = rest.name;
          changed = true;
        }
        if (changed) {
          await ef.save();
          totalUpdated++;
        }
      }

      const dishesToAdd = newDishesByRestaurant[rest.name] || [];
      console.log(`- Existing dishes: ${existingFoods.length}. Dishes to add from catalog: ${dishesToAdd.length}`);

      for (const dish of dishesToAdd) {
        const exists = await FoodModel.findOne({
          name: dish.name,
          restaurantId: rest._id
        });

        if (!exists) {
          await FoodModel.create({
            name: dish.name,
            description: dish.description,
            ingredients: dish.ingredients,
            price: dish.price,
            category: dish.category,
            image: dish.image,
            restaurantId: rest._id,
            restaurantName: rest.name,
            isTopDish: dish.isTopDish || false,
            discount: dish.discount || 0
          });
          totalAdded++;
          console.log(`  + Added "${dish.name}" (₹${dish.price}, Cat: ${dish.category})`);
        } else {
          console.log(`  * Dish "${dish.name}" already exists. Skipping.`);
        }
      }

      const updatedCount = await FoodModel.countDocuments({ restaurantId: rest._id });
      console.log(`  -> Final dish count for "${rest.name}": ${updatedCount}`);
    }

    const grandTotal = await FoodModel.countDocuments({});
    console.log(` Population complete!`);
    console.log(`Added: ${totalAdded} new dishes`);
    console.log(`Updated: ${totalUpdated} existing dishes`);
    console.log(`Total food catalog items in DB: ${grandTotal}`);
    process.exit(0);
  } catch (error) {
    console.error(" Error populating dishes:", error);
    process.exit(1);
  }
}

populate();
