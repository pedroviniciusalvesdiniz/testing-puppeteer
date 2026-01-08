import Teste from "@/scripts/teste";

export default function Home() {
  async function handleClick() {
    'use server'
    await Teste();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold">Hello World</h1>

      <form action={handleClick}>
        <button type="submit">Teste</button>
      </form>
    </div>
  );
}
