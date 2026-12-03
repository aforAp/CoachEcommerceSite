import {lazy, Suspense} from "react";
import WomenPageLoader from './WomenPageLoader.js';
const MyWomensPage = lazy(() => import('./WomenOriginalPage.tsx'));

const WomenPage = () => {
   
  return (
    <Suspense fallback={<WomenPageLoader />}>
      <MyWomensPage />
    </Suspense>
  )
}
export default WomenPage
