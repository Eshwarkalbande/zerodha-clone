import React, { useState } from "react";

import Hero from "./Hero";
import CreateTicket from "./CreateTicket";

function SupportPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Hero
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onClearSearch={() => setSearchTerm("")}
      />
      <CreateTicket
        searchTerm={searchTerm}
        onClearSearch={() => setSearchTerm("")}
      />
    </>
  );
}

export default SupportPage;
