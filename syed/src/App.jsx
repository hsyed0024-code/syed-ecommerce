import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SectionHeading from './components/SectionHeading'
import ProductCard from './components/ProductCard'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Back2top from './components/Back2top'

function App() {

   const products = [
  {
    id: 1,
    title: "Classic Leather Watch",
    description: "Elegant leather strap watch with minimalist design.",
    price: "120.00",
    originalPrice: "180.00",
    rating: 4.5,
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Smart Digital Watch",
    description: "Track fitness, notifications, and more with style.",
    price: "199.99",
    originalPrice: "250.00",
    rating: 4.2,
    reviews: 150,
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Luxury Gold Watch",
    description: "Premium gold finish watch for special occasions.",
    price: "350.00",
    originalPrice: "500.00",
    rating: 4.8,
    reviews: 95,
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Sporty Chronograph",
    description: "Durable and stylish chronograph for everyday wear.",
    price: "149.00",
    originalPrice: "200.00",
    rating: 4.3,
    reviews: 178,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
  },
];


  return (
    <>
      <Navbar />
      <Hero />
      <SectionHeading
        title="Featured Products"
        subtitle="Discover our hand-picked collection for you"
        align="center"
      />

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mx-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            title={product.title}
            description={product.description}
            price={product.price}
            originalPrice={product.originalPrice}
            rating={product.rating}
            reviews={product.reviews}
            onAddToCart={() => alert(`${product.title} added to cart!`)}
            onBuyNow={() => alert(`Buying ${product.title} now!`)}
          />
        ))}
      </div>

      <Footer />
      <Back2top />

      {/* <SectionHeading
        title="Best Sellers"
        subtitle="Top picks customers love"
        align="left"
      /> */}

    </>
  )
}

export default App
