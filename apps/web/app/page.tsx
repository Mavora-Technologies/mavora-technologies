
import { Hero } from '@/components/sections/Hero';
import { ValueProposition } from '@/components/sections/ValueProposition';
import { ProductsShowcase } from '@/components/sections/ProductsShowcase';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { SolutionMapping } from '@/components/sections/SolutionMapping';
import { HowWeWork } from '@/components/sections/HowWeWork';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function Home() {
  return (
    <main className="w-full overflow-x-clip">
      <Hero />
      <ValueProposition />
      <ProductsShowcase />
      <ServicesGrid />
      <SolutionMapping />
      <HowWeWork />
      <FinalCTA />
    </main>
  );
}
