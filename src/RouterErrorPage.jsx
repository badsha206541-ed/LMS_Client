import { useRouteError, useNavigate } from "react-router-dom";
import { GlobalErrorPage } from "./pages/GlobalErrorPage";

export default function RouterErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();
  return <GlobalErrorPage error={error} onReset={() => navigate(0)} />;
}
