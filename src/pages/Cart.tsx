import type { FC } from 'react';

const Cart: FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold">Keranjang Belanja</h1>
      <p className="mt-4 text-lg text-muted-foreground">Keranjang Anda masih kosong.</p>
    </div>
  );
};

export default Cart;