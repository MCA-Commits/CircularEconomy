const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&q=85`;

const listings = [
  ['used-laptop', 'Used Laptop', 15000, 'Electronics', 'Like New', 'Aarav Mehta', 'Bengaluru', 'photo-1496181133206-80ce9b88a853', 1, true, 'A dependable laptop in excellent condition, freshly cleaned and ready for work or study.'],
  ['smartphone', 'Smartphone', 5000, 'Electronics', 'Good', 'Priya S.', 'Pune', 'photo-1511707171634-5f897ff02aa9', 2, true, 'A well-maintained smartphone with a bright display and reliable battery life.'],
  ['headphones', 'Headphones', 500, 'Electronics', 'Good', 'Kabir Nair', 'Mumbai', 'photo-1505740420928-5e560c06d30e', 3, false, 'Comfortable over-ear headphones with clear sound. Tested and working perfectly.'],
  ['computer-monitor', 'Computer Monitor', 3000, 'Electronics', 'Fair', 'Rohan Das', 'Delhi', 'photo-1527443224154-c4a3942d3acf', 4, false, 'A practical desktop monitor with a crisp picture and a few signs of everyday use.'],
  ['wooden-chair', 'Wooden Chair', 800, 'Furniture', 'Good', 'Neha Kulkarni', 'Pune', 'photo-1503602642458-232111445657', 5, false, 'Solid wooden chair with a timeless look. Structurally sound and comfortable.'],
  ['study-table', 'Study Table', 1500, 'Furniture', 'Good', 'Ananya Rao', 'Bengaluru', 'photo-1499933374294-4584851497cc', 6, true, 'A spacious study table with a clean finish, perfect for a home office or student room.'],
  ['bookshelf', 'Bookshelf', 1200, 'Furniture', 'Fair', 'Dev Shah', 'Ahmedabad', 'photo-1594620302200-9a762244a156', 7, false, 'A sturdy bookshelf with plenty of room for books and keepsakes.'],
  ['sofa', 'Sofa', 4000, 'Furniture', 'Good', 'Ishita Roy', 'Kolkata', 'photo-1555041469-a586c61ea9bc', 8, true, 'A cozy, well-kept sofa in a neutral fabric. Clean and ready for its next home.'],
  ['denim-jacket', 'Denim Jacket', 400, 'Clothing', 'Good', 'Mira Thomas', 'Chennai', 'photo-1543076447-215ad9ba6923', 9, false, 'Classic denim jacket in great shape. A versatile wardrobe staple.'],
  ['sneakers', 'Sneakers', 700, 'Clothing', 'Like New', 'Arjun P.', 'Hyderabad', 'photo-1542291026-7eec264c27ff', 10, true, 'Lightly worn sneakers with plenty of life left. Cleaned and ready to go.'],
  ['backpack', 'Backpack', 350, 'Clothing', 'Good', 'Tara Menon', 'Kochi', 'photo-1553062407-98eeb64c6a62', 11, false, 'A roomy everyday backpack with useful pockets and sturdy zippers.'],
  ['wrist-watch', 'Wrist Watch', 600, 'Clothing', 'Fair', 'Nikhil Jain', 'Jaipur', 'photo-1523275335684-37898b6baf30', 12, false, 'A stylish everyday wrist watch, in working order with minor cosmetic wear.'],
  ['textbooks', 'Textbooks', 250, 'Books and Education', 'Good', 'Sana Ali', 'Lucknow', 'photo-1507842217343-583bb7270b66', 13, true, 'Useful course textbooks with clean pages and highlighted notes for easier revision.'],
  ['fiction-books', 'Fiction Books', 200, 'Books and Education', 'Good', 'Meera Iyer', 'Chennai', 'photo-1512820790803-83ca734da794', 14, false, 'A hand-picked set of much-loved fiction books, ready for another bookshelf.'],
  ['calculator', 'Calculator', 300, 'Books and Education', 'Like New', 'Vikram B.', 'Delhi', 'photo-1587145820266-a5951ee6f620', 15, false, 'A reliable scientific calculator in excellent working condition.'],
  ['study-kit', 'Study Kit', 400, 'Books and Education', 'Good', 'Riya Sharma', 'Indore', 'photo-1453738773917-9c3eff1db985', 16, true, 'A handy bundle of study essentials to make the new term a little easier.'],
  ['bicycle', 'Bicycle', 2500, 'Sports and Fitness', 'Good', 'Manav K.', 'Bengaluru', 'photo-1485965120184-e220f721d03e', 17, true, 'A smooth-riding bicycle, recently checked and great for commutes or weekend rides.'],
  ['cricket-bat', 'Cricket Bat', 500, 'Sports and Fitness', 'Fair', 'Yash Patel', 'Surat', 'photo-1531415074968-036ba1b575da', 18, false, 'A solid cricket bat with plenty of play left in it. A few scuffs from the pitch.'],
  ['dumbbells', 'Dumbbells', 600, 'Sports and Fitness', 'Good', 'Aditi Bose', 'Kolkata', 'photo-1583454110551-21f2fa2afe61', 19, false, 'A useful pair of dumbbells in good condition for a home workout setup.'],
  ['football', 'Football', 300, 'Sports and Fitness', 'Good', 'Rahul Verma', 'Noida', 'photo-1579952363873-27f3bade9f55', 20, true, 'A durable football for practice, play, and plenty of neighbourhood matches.'],
  ['mixer-grinder', 'Mixer Grinder', 900, 'Home Appliances', 'Good', 'Pooja N.', 'Mumbai', 'photo-1570222094114-d054a817e56b', 21, false, 'A reliable mixer grinder with working attachments, cleaned and tested.'],
  ['table-fan', 'Table Fan', 700, 'Home Appliances', 'Fair', 'Karan Gill', 'Amritsar', 'photo-1570222094114-d054a817e56b', 22, false, 'A compact table fan that works well and is ready to keep a new room cool.'],
  ['microwave-oven', 'Microwave Oven', 2500, 'Home Appliances', 'Like New', 'Sneha Reddy', 'Hyderabad', 'photo-1574269909862-7e1d70bb8078', 23, true, 'A clean microwave oven in excellent working condition, with an easy-to-use control panel.'],
  ['electric-iron', 'Electric Iron', 300, 'Home Appliances', 'Good', 'Om Prakash', 'Nagpur', 'photo-1585771724684-38269d6639fd', 24, false, 'A lightweight electric iron that heats evenly and works just as it should.'],
];

export const categories = [
  'Electronics',
  'Furniture',
  'Clothing',
  'Books and Education',
  'Sports and Fitness',
  'Home Appliances',
];

export const products = listings.map(
  ([id, name, price, category, condition, seller, location, photo, daysAgo, featured, description], index) => ({
    id,
    name,
    price,
    category,
    condition,
    seller,
    location,
    image: image(photo),
    daysAgo,
    featured,
    description,
    listedAt: Date.now() - daysAgo * 24 * 60 * 60 * 1000 - index,
  }),
);
