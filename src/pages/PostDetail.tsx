import type { FC } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const PostDetail: FC = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div>
      <Button variant="outline" asChild className="mb-6">
        <Link to="/">&larr; Kembali ke Blog</Link>
      </Button>
      <h1 className="text-4xl font-bold">Detail Post: {slug}</h1>
      <div className="mt-4 p-6 bg-muted rounded-lg">
        <p>Konten untuk <span className="font-mono bg-secondary px-2 py-1 rounded">{slug}</span> akan ditampilkan di sini.</p>
      </div>
    </div>
  );
};

export default PostDetail;