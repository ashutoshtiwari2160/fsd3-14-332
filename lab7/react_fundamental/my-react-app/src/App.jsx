function App() {
  const books =

[
  {
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "price": 299,
    "rating": 4.5,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg"
  },
  {
    "name": "Atomic Habits",
    "author": "James Clear",
    "price": 450,
    "rating": 4.8,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
  },
  {
    "name": "Rich Dad Poor Dad",
    "author": "Robert T. Kiyosaki",
    "price": 350,
    "rating": 4.6,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
  },
  {
    "name": "The Psychology of Money",
    "author": "Morgan Housel",
    "price": 399,
    "rating": 4.7,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
  },
  {
    "name": "Ikigai",
    "author": "Hector Garcia and Francesc Miralles",
    "price": 280,
    "rating": 4.3,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg"
  },
  {
    "name": "Deep Work",
    "author": "Cal Newport",
    "price": 420,
    "rating": 4.5,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg"
  },
  {
    "name": "The 48 Laws of Power",
    "author": "Robert Greene",
    "price": 550,
    "rating": 4.4,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780140280197-L.jpg"
  },
  {
    "name": "Think and Grow Rich",
    "author": "Napoleon Hill",
    "price": 250,
    "rating": 4.2,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg"
  },
  {
    "name": "Can't Hurt Me",
    "author": "David Goggins",
    "price": 499,
    "rating": 4.7,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781544512280-L.jpg"
  },
  {
    "name": "The Subtle Art of Not Giving a F*ck",
    "author": "Mark Manson",
    "price": 320,
    "rating": 4.1,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg"
  }

]


  
  return (
    <>
      <h1>Hello</h1>
      <Hello{...books[0]}
      />
    </>
  );
}

function Hello(args) {
  return (
    <>
      <h1>{args.name}</h1>
      <h2>Rs. {args.price}</h2>
      <h3>Author: {args.author}</h3>
    </>
  );
}

export default App;