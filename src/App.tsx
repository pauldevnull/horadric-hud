import { TerrorZoneWidget } from "./features/tz/TerrorZoneWidget";
import { BreakpointWidget } from "./features/breakpoints/BreakpointWidget";

export default function App() {
  return (
    <div className="w-screen h-screen relative overflow-hidden">
      <div className="absolute top-60 right-60 flex flex-col items-end">
        <TerrorZoneWidget />
      </div>
      <div className="absolute top-60 left-60 flex flex-col items-start">
        <BreakpointWidget />
      </div>
    </div>
  );
}
