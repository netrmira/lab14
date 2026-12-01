
import Image from "next/image";
import { getCabin } from "@/app/_lib/data-service";

export default async function Page({ params }) {
  const { cabinId } = await params;
  const cabin = await getCabin(cabinId);

  const { name, maxCapacity, regularPrice, discount, image, description } =
    cabin;

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="grid grid-cols-2 gap-20 border border-primary-800 py-3 px-10">
        <div className="relative scale-[1.15]">
          <Image
            src={image}
            fill
            className="object-cover"
            alt={`Cabin ${name}`}
          />
        </div>

        <div>
          <h1 className="text-4xl font-semibold text-accent-400 mb-5">
            Cabin {name}
          </h1>

          <p className="text-lg text-primary-200 mb-8">
            {description}
          </p>

          <ul className="flex flex-col gap-4 mb-7">
            <li>Maximum capacity: {maxCapacity} guests</li>
            <li>Price per night: ${regularPrice - discount}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
