import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { LoaderPageWithoutBG } from "./components/ui/Loader";
import { SWRProvider } from "./lib/swr";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { RouterConfig } from "./Navigation/RouterConfig";

function App() {
  return (
    <SWRProvider>
      <Suspense fallback={<LoaderPageWithoutBG />}>
        <BrowserRouter>
          <RouterConfig />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </BrowserRouter>
      </Suspense>
    </SWRProvider>
  );
}

export default App;