import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Delicious Recipes 🍽️
      </h1>

      <div className="grid sm:grid-cols-2 gap-6">

        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/recipe1.jpg"
            alt="Recipe 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Spicy Pasta</h2>
        </div>

        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/recipe2.jpg"
            alt="Recipe 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Chicken BBQ</h2>
        </div>

      </div>

    </div>
  );
}