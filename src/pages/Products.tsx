import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';

type Product = {
  id: string;
  name: string;
  price: string;
};

const products: Product[] = [
  { id: 'p1', name: 'T-Shirt Keren', price: 'Rp 150.000' },
  { id: 'p2', name: 'Sepatu Lari', price: 'Rp 750.000' },
  { id: 'p3', name: 'Topi Baseball', price: 'Rp 120.000' }
];

const Products: FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Katalog Produk</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <Card key={product.id}>
            <CardHeader>
              <CardTitle>{product.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-semibold">{product.price}</p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link to={`/products/${product.id}`}>Lihat Detail</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Products;