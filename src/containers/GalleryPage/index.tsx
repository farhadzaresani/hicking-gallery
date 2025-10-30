"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Image from "next/image";
import mockImages from "./mockData";
import { GalleryModal } from "@/components";

export default function GalleryPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const selectedId = searchParams.get("id") ?? undefined;
  const selectedImage = selectedId
    ? mockImages.find((img) => img.id === selectedId)
    : undefined;

  const openModal = (id: string) => {
    const url = `${pathname}?id=${encodeURIComponent(id)}`;
    router.push(url, { scroll: false });
  };

  const closeModal = () => {
    router.push(pathname, { scroll: false });
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Hiking Memories</h1>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
        {mockImages.map((img) => (
          <div key={img.id} className="mb-4 break-inside-avoid">
            <button
              className="focus:outline-none  overflow-hidden shadow hover:shadow-2xl transition-all duration-300 w-full cursor-pointer"
              onClick={() => openModal(img.id)}
              aria-label={`View details for ${img.title}`}
              style={{ display: "block", width: "100%" }}
            >
              <Image
                src={img.src}
                alt={img.title}
                width={400}
                height={300}
                className="object-cover w-full h-auto"
                style={{ background: "#d1f1e0" }}
              />
            </button>
          </div>
        ))}
      </div>
      {selectedImage && (
        <GalleryModal image={selectedImage} onClose={closeModal} />
      )}
    </div>
  );
}
