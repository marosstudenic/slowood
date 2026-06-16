import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import studioData, { type TStudioItem } from "@/app/(public)/studio/data";

// "Most popular" products for the homepage. There's no popularity metric yet, so
// this is a hand-picked, ordered selection of studio products — edit the slug list
// to change what's featured. Each card links to its /studio/[slug] detail page.
const POPULAR_SLUGS = [
  "soliterny-pnik",
  "dizajnove-sedadlo",
  "stolik",
  "doska-na-krajanie",
];

const popularProducts = POPULAR_SLUGS.map((slug) =>
  studioData.find((product) => product.slug === slug)
).filter((product): product is TStudioItem => Boolean(product));

export const PopularProducts = () => {
  if (popularProducts.length === 0) return null;

  return (
    <section>
      <div className="flex items-baseline justify-between mb-2 max-md:px-6">
        <h2 className="uppercase font-bold text-lg tracking-wider">
          Najobľúbenejšie produkty
        </h2>
        <Link
          href="/studio"
          className="uppercase text-sm underline tracking-wider"
        >
          Zobraziť všetko
        </Link>
      </div>
      <div className="grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-8">
        {popularProducts.map((product) => (
          <Link
            href={`/studio/${product.slug}`}
            key={product.slug}
            className="w-full flex flex-col hover:scale-105 transition-all cursor-pointer max-md:px-6"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={400}
              className="object-cover w-full h-48"
            />
            <div className="pt-2 flex justify-between items-start gap-4">
              <div>
                <p className="uppercase font-twCent tracking-wider text-md">
                  {product.name}
                </p>
                <p className="text-sm text-primary-text pt-1">{product.price}</p>
              </div>
              <ArrowRight strokeWidth={1} className="shrink-0 mt-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
