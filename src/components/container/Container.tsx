import  { ReactNode } from 'react';

interface Container {
  children: ReactNode;
}

function ShopContainer({ children }: Container): ReactNode {
  return <div className='container items-center justify-between  mx-auto mt-15'>
    {children}
    </div>;
}

export default ShopContainer;
