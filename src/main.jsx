import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
// Import store and persistor
import { store, persistor } from "./redux/store.js"
// Import PersistGate
import { PersistGate } from 'redux-persist/integration/react'; 
import { router } from "./App.jsx";
import "./index.css";


ReactDOM.createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        {/* Wrap the application with PersistGate */}
        {/* loading={null} is a required prop for a loading component */}
        <PersistGate loading={null} persistor={persistor}>
            <RouterProvider router={router} />
        </PersistGate>
    </Provider>
);