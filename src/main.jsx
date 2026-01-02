import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
// Import store and persistor
import { store, persistor } from "./redux/store.js";
// Import PersistGate
import { PersistGate } from "redux-persist/integration/react";
import { router } from "./App.jsx";
import "./index.css";
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";
import { GlobalAlert } from "./components/common/GlobalAlert.jsx";
import { Toaster } from "react-hot-toast";
ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
     <GlobalAlert/>
    {/* Wrap the application with PersistGate */}
    {/* loading={null} is a required prop for a loading component */}
    <PersistGate loading={<div>Loading app...</div>} persistor={persistor}>
    
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    <Toaster />
    </PersistGate>
  </Provider>
);
