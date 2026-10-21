// therbel.css is bundled globally via src/index.css so it never depends on
// this route's lazy chunk loading successfully.
import TherbelApp from "../../components/projectCom/therbelCom/TherbelApp";

export default function TherbelMain() {
  return <TherbelApp />;
}
