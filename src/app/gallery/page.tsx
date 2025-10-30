import GalleryPage from "@/containers/GalleryPage";

import { Suspense } from "react";

const page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GalleryPage />
    </Suspense>
  );
};

export default page;
