import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

type Post = {
  slug: string;
  title: string;
  excerpt: string;
};

const posts: Post[] = [
  { slug: 'belajar-typescript', title: 'Belajar TypeScript', excerpt: 'Panduan untuk pemula.' },
  { slug: 'vite-dan-react', title: 'Setup Vite & React', excerpt: 'Membuat proyek modern dan cepat.' }
];

const Home: FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Blog Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <Card key={post.slug}>
            <CardHeader>
              <CardTitle>{post.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{post.excerpt}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button asChild>
                <Link to={`/posts/${post.slug}`}>Baca Selengkapnya</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Home;