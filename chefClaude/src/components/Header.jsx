function Header() {
  return (
    <header className="bg-[#FFFF]">
      <nav className="flex items-center justify-center gap-3 shadow-sm w-full p-3">
        <img
          className="w-12.5"
          src="./src/images/chef-claude-icon.png"
          alt=""
        />
        <h1 className="text-4xl font-semibold">Chef Claude</h1>
      </nav>
    </header>
  );
}

export default Header;
