export default function Header() {
  return (
    <header className="p-4 border-bottom">
      <nav className="container d-flex justify-content-between align-items-center">
        <img src="../pic/Logo (1).png" />
        <div className="search-input position-relative ">
          <i class="icon-search fa-solid fa-magnifying-glass position-absolute"></i>
          <input type="text" placeholder="Search" />
        </div>
        <div className="links ">
          <ul className="d-flex align-items-center list-unstyled gap-4 m-0">
            <li>Home</li>
            <li>About</li>
            <li>Contact Us</li>
            <li>Blog</li>
          </ul>
        </div>
        <div className="icons d-flex gap-4">
          <i class="fa-regular fa-heart"></i>
          <i class="fa-solid fa-cart-shopping"></i>
          <i class="fa-regular fa-user"></i>
        </div>
      </nav>
    </header>
  );
}
