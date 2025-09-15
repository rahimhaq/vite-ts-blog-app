import type { FC } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import PostDetail from './pages/PostDetail';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import { Button } from '@/components/ui/button';

const App: FC = () => {
  return (
    <>
      <header className="bg-background border-b sticky top-0 z-50">
        <nav className="container mx-auto p-4 flex justify-between items-center">
          <Link to="/" className="font-bold text-lg">
            MySite
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link to="/">Blog</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/about">About</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/products">Store</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/cart">Cart</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto p-6">
        <Routes>
          {/* Checkpoint 1: Blog */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/posts/:slug" element={<PostDetail />} />

          {/* Checkpoint 2: Store */}
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </>
  );
};

export default App;