function Main() {
  return (
    <main className="flex justify-center gap-2 py-8">
      <form className="flex gap-3 justify-center grow px-8">
        <input
          className="border border-[#D1D5DB] rounded-sm py-4 px-5 grow min-w-38 max-w-100"
          type="text"
          placeholder="e.g oregano"
          aria-label="Add ingredient"
        />
        <button className="py-2 px-4 bg-black text-white font-semibold rounded-sm">
          Add ingredient
        </button>
      </form>
    </main>
  );
}

export default Main;
