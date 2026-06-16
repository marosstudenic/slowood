import { Rotate3d } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import products3d from "@/app/(public)/ponuka/products3d";

// Showcase of every ponuka product with the interactive 3D viewer enabled. Each
// card links to the product's detail page, where the 3D model can be opened.
export const Products3D = () => {
  if (products3d.length === 0) return null;

  return (
    <section>
      <h2 className="uppercase font-bold text-lg mb-2 max-md:px-6 tracking-wider">
        Prezrite si v 3D
      </h2>
      <div className="grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-8">
        {products3d.map((product) => (
          <Link
            href={product.href}
            key={product.href}
            className="w-full flex flex-col hover:scale-105 transition-all cursor-pointer max-md:px-6"
          >
            <div className="relative w-full h-48">
              <Image
                src={product.image}
                alt={product.title}
                width={400}
                height={400}
                className="object-cover w-full h-48"
              />
              <span className="absolute top-2 left-2 bg-black text-white text-xs uppercase tracking-wider px-2 py-1 flex items-center gap-1">
                <Rotate3d strokeWidth={1.5} className="w-3.5 h-3.5" /> 3D
              </span>
            </div>
            <p className="uppercase font-twCent tracking-wider text-md pt-2">
              {product.title}
            </p>
            <p className="text-sm text-primary-text pt-1">
              {product.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};
