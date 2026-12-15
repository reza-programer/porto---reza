import { cookies } from 'next/headers';
import { Portfolio } from './Navbar';

export async function PortfolioFrame({ children }: { children: React.ReactNode }) {
  const night = (await cookies()).get('portfolio-theme')?.value === 'night';
  return <Portfolio initialNight={night}>{children}</Portfolio>;
}
