import { Header, Footer, StickyCallButton } from "../../shared-ui/src";

function App() {
  const navigation = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Categories", href: "/categories" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header
        navigation={navigation}
        accountHref="/account"
        cartHref="/cart"
        tradeAccountHref="/trade-account"
      />

      <main className="flex-1">
        <h3 className="text-2xl font-semibold text-center">AirVault - User</h3>
      </main>

      <Footer navigation={navigation} />

      <StickyCallButton phoneNumber="9664788582" label="Call Us" />
    </div>
  );
}

export default App;
