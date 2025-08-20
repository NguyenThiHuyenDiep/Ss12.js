import React from "react";

function UserLayout() {
  const Header = () => (
    <div
      style={{
        backgroundColor: "#cbd5e1",
        padding: "16px",
        textAlign: "center",
      }}
    >
      Header
    </div>
  );

  const Navbar = () => (
    <div
      style={{
        backgroundColor: "#9ca3af",
        padding: "12px",
        textAlign: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      Navigation
    </div>
  );

  // Menu
  const Menu = () => (
    <div
      style={{
        backgroundColor: "green",
        color: "white",
        padding: "16px",
        flex: "0 0 200px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      Menu
    </div>
  );

  const Article = () => (
    <div
      style={{
        backgroundColor: "#6b91dfff",
        padding: "16px",
        flex: "0 0 200px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      Article
    </div>
  );

  const Cart = () => (
    <div
      style={{
        backgroundColor: "white",
        padding: "20px",
        textAlign: "center",
        border: "0px solid ",
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
      }}
    >
      Cart
    </div>
  );

  const Main = () => (
    <div
      style={{
        backgroundColor: "#fee2e2",
        flex: 1,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "30px",
        padding: "30px",
      }}
    >
      {Array.from({ length: 16 }).map((_, i) => (
        <Cart key={i} />
      ))}
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header />
      <Navbar />
      <div style={{ display: "flex", flex: 1 }}>
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
}

export default UserLayout;