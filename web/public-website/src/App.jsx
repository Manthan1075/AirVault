import { useState } from "react";
import {
  Header,
  Footer,
  StickyCallButton,
  Modal,
  Button,
} from "../../shared-ui/src";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigation = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Categories", href: "/categories" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header navigation={navigation} />

      <main className="flex-1">
        <h3 className="text-2xl font-semibold text-center">
          AirVault - Public Website
        </h3>{" "}
        <div className="p-10">
          <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
        </div>
        <Modal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Confirm Action"
          size="sm"
          actions={
            <>
              <Button variant="outlined" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>

              <Button
                onClick={() => {
                  console.log("Confirmed");
                  setIsModalOpen(false);
                }}
              >
                Confirm
              </Button>
            </>
          }
        >
          <p className="text-sm text-slate-600">
            Are you sure you want to continue?
          </p>
        </Modal>
      </main>

      <Footer navigation={navigation} />

      <StickyCallButton phoneNumber="9664788582" label="Call Us" />
    </div>
  );
}

export default App;
