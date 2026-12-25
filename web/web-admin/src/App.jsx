import { Header, Footer } from "../../shared-ui/src";

function App() {
  const adminNavigation = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Products", href: "/products" },
    { label: "Orders", href: "/orders" },
    { label: "Customers", href: "/customers" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header
        navigation={adminNavigation}
        showSearch={false}
        showAccount={true}
        showCart={false}
        showTradeAccount={false}
      />

      <main className="flex-1">
        <h3 className="text-2xl font-semibold text-center">
          AirVault - Web Admin
        </h3>
      </main>

      <Footer navigation={adminNavigation} />
    </div>
  );
}

export default App;
