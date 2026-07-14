import React from "react";
// shrimp-feeder.css is bundled globally via src/index.css so it never
// depends on this route's lazy chunk loading successfully.
import ShrimpFeederApp from "./shrimpFeederCom/ShrimpFeederApp";

export const ShrimpFeeder = () => <ShrimpFeederApp />;

export default ShrimpFeeder;
