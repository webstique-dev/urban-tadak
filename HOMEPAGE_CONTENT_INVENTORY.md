# Urban Tadka — Homepage Content & Asset Inventory

Audited on 2026-12-22 against the live site https://www.urbantadkahk.com/ (Home, Menu, About Us,
Catering & Parties, Gallery, Contact) and the local project. This is the source of truth for the
homepage redesign: nothing on the homepage should say more than what is listed here.

## 1. Restaurant facts (verified on live site)

| Item | Value |
| --- | --- |
| Name | URBAN TADKA \| 城市塔德卡 |
| Positioning | Authentic Indian Restaurant in Hong Kong |
| Address | 01/F, Surson Commercial Building, 140-142 Austin Road, Tsim Sha Tsui, Kowloon, Hong Kong |
| Restaurant phone | +852-64440020 |
| Manager in charge | +852 -6575 6255 |
| Email | manager@urbantadkahk.com |
| Lunch | 11:30 AM – 3:00 PM |
| Dinner | 6:00 PM – 10:30 PM |
| WhatsApp | https://wa.me/85264440020 |
| Booking | `/book-table` (local React page with form, unchanged) |
| Menu notes | Prices in HKD · 10% Service Charge additional |

## 2. Copy (verbatim from the live site)

- Hero eyebrow: "Enjoy an unforgettable experience"
- About eyebrow and heading: "Made with love" / "Taste the Difference"
- Brand paragraph (footer): "Discover delicious Indian food at URBAN TADKA | 城市塔德卡, an authentic
  Indian restaurant in Hong Kong. Enjoy flavorful lunch, dinner, desserts, and more in a vibrant
  dining experience."
- Four promises:
  - Fresh Ingredients: "Sourced daily from Hongkong's market & local organic farms."
  - Master Chefs: "Crafted by culinary masters with over two decades of experience."
  - Delicious Taste: "Authentic traditional recipes enhanced with modern elegance."
  - Good Hospitality: "Delivered fresh in eco-friendly temperature sealed boxes."
- Menu categories (home): Chaat Corner 街頭小吃, Starters 前菜, Main Course 主菜, with their live
  descriptions.
- Private Parties (Catering page): "Celebrate life's special moments at Urban Tadka. Whether it's a
  birthday, anniversary, engagement or a private get-together, our warm ambience, delicious food and
  attentive service create the perfect setting for an unforgettable experience."
- Blog section intro: "Discover the rich flavours of Indian cuisine, seasonal menu specials,
  traditional spice blends, and the culinary stories behind every dish at Urban Tadka."

### Blogs (live)
Titles and opening lines only. Every "READ ARTICLE" link on the live site points to `#`; no article
pages or full article text exist.

1. Discover the Rich Flavours of Authentic Indian Food in Hong Kong: "Indian cuisine is loved around
   the world for its rich flavours…" (image `BLOG 1.jpeg`)
2. 10 Must-Try Indian Dishes for Every Food Lover: "Indian cuisine is a celebration of taste,
   colour, aroma and tradition…" (image `BLOG 2.jpeg`)
3. Indian Vegetarian Food: Delicious Dishes You Need to Try: "Indian vegetarian cuisine is famous
   for its incredible variety, vibrant colours and rich flavours." (image `BLOG 3.jpeg`)

### Testimonials (live, all three)
- TOBEY M.: "Amazing Indian food with rich flavours and fresh ingredients. The Paneer Tikka and Dal
  Makhani were delicious…"
- SARAH: "A lovely place for Indian cuisine! … Chilli Paneer … Rasmalai …"
- PETER: "Had a wonderful dining experience at Urban Tadka. The food was flavourful, the
  presentation was beautiful, and the service was welcoming. We especially enjoyed the Butter
  Chicken and Chicken Biryani. A great place to enjoy authentic Indian flavours with family and
  friends."

The live site shows no star ratings, so the homepage shows none.

## 3. Discrepancies found

| Where | Issue | Homepage handling |
| --- | --- | --- |
| Local `TESTIMONIALS` (Peter) | The quote doesn't match the live site | Homepage uses the live quote |
| Local `CULINARY_STORIES` | Excerpts and `content` were written locally, not taken from the live site | Homepage shows the live titles and opening lines only |
| Local `PILLARS` (Good Hospitality) | Text differs from the live site | Homepage uses the live text |
| Live gallery and blog `alt` text | Labels such as "Pink Dragon Roll", "Yellowtail Tacos", "Omakase" and "Sake Pairing" describe a different restaurant | Replaced with accurate descriptions |
| Live About page | Body copy is placeholder text about Thai food, and Fresh Ingredients mentions "Tokyo's Toyosu market" | Not used |
| Live social links | Instagram, Facebook and YouTube links have an empty `href` | Footer keeps the icons only if real URLs are added (see `RESTAURANT_INFO.social`) |
| Live site | No video on the homepage | The local `restaurant-montage.mov` (200 MB) isn't loaded on the homepage until it's transcoded |

## 4. Photography

There is one consistent professional shoot (white marble, brass handis, 900×600 or 600×900) under
`public/assets/food/`, plus 1344×756 dark-styled single-dish images and 1254–1600px images taken from
the live site.

| Use | File | Shows |
| --- | --- | --- |
| Hero (main) | `dishes/about-thali-feast.jpg` 1122×1402 | Overhead thali spread |
| Hero (secondary) | `gallery/gallery-dining-guests.jpg` 1536×1024 | Dining room with guests and the Urban Tadka sign |
| Intro | `interior/team-chefs.jpg`, `food/foodgp1.jpg` | Chef team at the logo wall; table spread |
| Experience | `interior/dining-room-hero.jpg`, `outside/outside-storefront.jpg`, `gallery/gallery-dining-guests.jpg` | Dining hall, Austin Road storefront |
| Gallery | `gallery/*` (rasmalai, kulfi, chilli paneer, dining guests), `food/lambchop_closeup`, `food/biriyani_closeup`, `food/platter_closeup`, `outside/outside-signage` | All Urban Tadka dishes or venue |
| Blogs | `dishes/story-*.jpg` | Live blog images |
| Reservation | `dishes/category-main-course.jpg` | Curries and naan spread |

### Menu slider dishes (names, descriptions and prices from `menuData.js`, which matches the live Menu page)

| Category | Dish | Price (HKD) | Photo |
| --- | --- | --- | --- |
| Chaat Corner | Pani Poori | 58 | `food/pani-poori.jpg` |
| Chaat Corner | Aloo Tikki Chaat | 58 | `food/aloo-tikki-chaat.jpg` |
| Chaat Corner | Palak Patte ki Chaat | 68 | `food/palak-patte-ki-chaat.jpg` |
| Chaat Corner | Dahi Poori | 58 | `food/chaat_closeup.jpg` |
| Chaat Corner | Avocado Prawn Salad | 118 | `food/prawnsalad_closeup.jpg` |
| Starters | Broccoli Cheese Tikki | 98 | `food/green_cutlet_candid.jpg` |
| Starters | Chilli Paneer | 108 | `gallery/gallery-chilli-paneer.jpg` |
| Starters | Traditional Indian Samosa | 58 | `food/traditional-indian-samosa.jpg` |
| Starters | Pav Bhaji | 98 | `food/pav-bhaji.jpg` |
| Starters | Falafel With Hummus & Pita | 108 | `food/falafel_closeup.jpg` |
| Main Course | Murg Makhanwala | 118 | `food/masala_45.jpg` |
| Main Course | Chicken Chettinad | 138 | `food/chettinaad_closeup.jpg` |
| Main Course | Mutton Rogan Josh | 158 | `food/lambcurry_45.jpg` |
| Main Course | Palak Paneer | 98 | `food/palakpaneer_closeup.jpg` |
| Main Course | Paneer Butter Masala | 98 | `food/paneermasala_closeup2.jpg` |
| Main Course | Chana Masala | 88 | `food/cholay_closeup.jpg` |

## 5. Performance baseline

- `public/assets/video/restaurant-montage.mov`: 200 MB QuickTime, previously autoplayed with
  `preload="auto"` on the homepage. Removed from the homepage. Transcoding needs ffmpeg, which isn't
  installed here.
- 1344×756 dish images are about 750 KB each as JPEG. Responsive AVIF/WebP versions are generated
  into `public/assets/opt/` by `scripts/optimize-images.sh`.
