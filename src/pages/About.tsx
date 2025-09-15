import type { FC } from 'react';

const About: FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold">Tentang Kami</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Ini adalah proyek latihan yang dibangun dengan Vite, React, TypeScript, dan ShadCN UI.
      </p>
    </div>
  );
};

export default About;