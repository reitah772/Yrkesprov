import { getPokemons } from "@/lib/pokemon";

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pokemons</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">

          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Pokemon</th>
              <th className="p-2 border">Weight</th>
              <th className="p-2 border">Height</th>
              <th className="p-2 border">Base Exp</th>
            </tr>
          </thead>

          <tbody>
            {pokemons.map((p) => (
              <tr key={p.id} className="text-center hover:bg-gray-100">
                <td className="border p-2">{p.id}</td>
                <td className="border p-2">{p.pokemon}</td>
                <td className="border p-2">{p.weight}</td>
                <td className="border p-2">{p.height}</td>
                <td className="border p-2">{p.base_experience}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}