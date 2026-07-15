import LandingPage from "./LandingPage";

// Wrapper that scopes all RetinoVR styles under `.retinovr-page`.
export default function RetinoVRApp() {
  return (
    <div className="retinovr-page">
      <LandingPage />
    </div>
  );
}
