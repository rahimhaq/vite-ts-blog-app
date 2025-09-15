import type { FC } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const ProductDetail: FC = () => {
  const { productId } = useParams<{ productId: string }>();

  return (
    <div>
      <Button variant="outline" asChild className="mb-6">
        <Link to="/products">&larr; Kembali ke Toko</Link>
      </Button>
      <h1 className="text-4xl font-bold">Detail Produk: {productId}</h1>
      <div className="mt-4 p-6 bg-muted rounded-lg">
        <p>Detail untuk produk ID <span className="font-mono bg-secondary px-2 py-1 rounded">{productId}</span> akan ada di sini.</p>
      </div>
    </div>
  );
};

export default ProductDetail;