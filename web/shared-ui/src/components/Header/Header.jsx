import { useState } from "react";
import Logo from "../Logo/Logo";
import Button from "../Button/Button";
import Input from "../Input/Input";

import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Search as SearchIcon,
  PersonOutlined as PersonIcon,
  ShoppingCartOutlined as CartIcon,
} from "@mui/icons-material";

const defaultNavigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function Header({
  navigation = defaultNavigation,
  accountHref = "/account",
  cartHref = "/cart",
  tradeAccountHref = "/trade-account",
  searchPlaceholder = "Search products or part numbers...",
  onSearch,
  showSearch = true,
  showAccount = true,
  showCart = true,
  showTradeAccount = true,
  labels = {},
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const closeMenu = () => setMenuOpen(false);

  const handleSearch = (event) => {
    event.preventDefault();

    const value = searchValue.trim();

    if (value) {
      onSearch?.(value);
    }
  };

  const SearchBar = ({ mobile = false }) => (
    <form
      onSubmit={handleSearch}
      className={`w-full ${mobile ? "h-[44px]" : "max-w-[385px]"}`}
    >
      <Input
        type="search"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder={searchPlaceholder}
        startIcon={<SearchIcon sx={{ fontSize: 18 }} />}
        fullWidth
        size="small"
      />
    </form>
  );

  const Shortcut = ({ href, label, Icon }) => (
    <a
      href={href}
      className="flex w-[43px] shrink-0 flex-col items-center justify-center gap-[2px] text-[#172B45] transition hover:text-[#1766A5]"
    >
      <Icon sx={{ fontSize: 21 }} />

      <span className="text-[10px] leading-[13px] text-[#536982]">{label}</span>
    </a>
  );

  return (
    <header className="z-50 w-full bg-white">
      <div className="h-[3px] w-full bg-[#1766A5]" />

      <div className="w-full bg-white">
        <div className="mx-auto flex min-h-[73px] max-w-[1440px] items-center justify-between gap-4 px-[15px]">
          <a
            href="/"
            aria-label="AirVault home"
            onClick={closeMenu}
            className="flex w-[160px] shrink-0 items-center"
          >
            <Logo />
          </a>

          {showSearch && (
            <div className="hidden min-w-0 flex-1 justify-center md:flex">
              <SearchBar />
            </div>
          )}

          <div className="hidden shrink-0 items-center gap-[6px] md:flex">
            {showAccount && (
              <Shortcut
                href={accountHref}
                label={labels.account || "Account"}
                Icon={PersonIcon}
              />
            )}

            {showCart && (
              <Shortcut
                href={cartHref}
                label={labels.cart || "Cart"}
                Icon={CartIcon}
              />
            )}
          </div>

          <div className="ml-auto flex items-center gap-1 md:hidden">
            {showAccount && (
              <a
                href={accountHref}
                aria-label="Account"
                className="flex h-9 w-9 items-center justify-center text-[#172B45]"
              >
                <PersonIcon />
              </a>
            )}

            {showCart && (
              <a
                href={cartHref}
                aria-label="Cart"
                className="flex h-9 w-9 items-center justify-center text-[#172B45]"
              >
                <CartIcon />
              </a>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-md text-[#172B45] hover:bg-[#F1F5F9]"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {showSearch && (
          <div className="px-[15px] pb-3 md:hidden">
            <SearchBar mobile />
          </div>
        )}
      </div>

      <div className="h-[2px] w-full bg-[#F1F5F9]" />

      <nav className="hidden h-[62px] w-full bg-white md:block">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-[15px]">
          <div className="flex h-full items-center gap-[16px]">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[13px] font-bold leading-[18px] text-[#172B45] transition-colors hover:text-[#1766A5]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {showTradeAccount && (
            <Button
              href={tradeAccountHref}
              variant="primary"
              size="small"
              className="!h-[35px] !rounded-[9px] !px-[13px] !text-[13px] !font-bold"
            >
              {labels.tradeAccount || "Trade Account"}
            </Button>
          )}
        </div>
      </nav>

      {menuOpen && (
        <nav className="border-t border-slate-200 bg-white px-[15px] py-3 shadow-lg md:hidden">
          <div className="flex flex-col">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-slate-100 py-3 text-[13px] font-semibold text-[#172B45] hover:text-[#1766A5]"
              >
                {item.label}
              </a>
            ))}

            {showTradeAccount && (
              <div className="mt-3">
                <Button
                  href={tradeAccountHref}
                  variant="primary"
                  size="medium"
                  fullWidth
                  onClick={closeMenu}
                >
                  {labels.tradeAccount || "Trade Account"}
                </Button>
              </div>
            )}
          </div>
        </nav>
      )}

      <div className="h-[5px] w-full" />
    </header>
  );
}

export default Header;
