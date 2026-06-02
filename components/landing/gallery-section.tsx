"use client";

import { SafeImage } from "@/components/landing/safe-image";
import { SectionBadge } from "@/components/landing/section-badge";
import { cn } from "@/lib/utils";

const galleryItems = [
  {
    title: "Volunteer Cleanup Day",
    alt: "Volunteer helping clean up and care for a local community space",
    src: "https://plus.unsplash.com/premium_photo-1661775322183-bf9d38cff431?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHZvbHVudGVlcnxlbnwwfHwwfHx8MA%3D%3D",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Neighborhood Check-In",
    alt: "Neighbors sharing time together at a local cafe",
    src: "https://images.unsplash.com/photo-1626386717059-90e48caba29e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHZvbHVudGVlcnxlbnwwfHwwfHx8MA%3D%3D",
    className: "md:col-span-1",
  },
  {
    title: "Food and Supply Support",
    alt: "Community members gathering fresh produce and essentials for families",
    src: "https://images.unsplash.com/photo-1733809637989-46f9b310a6cb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fHZvbHVudGVlcnxlbnwwfHwwfHx8MA%3D%3D",
    className: "md:col-span-1",
  },
  {
    title: "Family Support Visit",
    alt: "A family receiving neighborly support at their home",
    src: "https://images.unsplash.com/photo-1526976668912-1a811878dd37?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHZvbHVudGVlcnxlbnwwfHwwfHx8MA%3D%3D",
    className: "md:col-span-2",
  },
];

function GalleryCard({
  title,
  alt,
  src,
  className,
}: {
  title: string;
  alt: string;
  src?: string;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/8 shadow-none",
        className,
      )}
    >
      {src ? (
        <SafeImage
          src={src}
          alt={alt}
          width={1200}
          height={900}
          className="h-full min-h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          fallback={
            <div className="flex h-full min-h-72 items-end bg-[linear-gradient(180deg,#1f4f87_0%,#4f6f1f_100%)] p-6">
              <p className="font-heading text-3xl text-[var(--cv-off-white)]">
                {title}
              </p>
            </div>
          }
        />
      ) : (
        <div className="flex h-full min-h-72 items-end bg-[linear-gradient(180deg,#1f4f87_0%,#4f6f1f_100%)] p-6">
          <p className="font-heading text-3xl text-[var(--cv-off-white)]">
            {title}
          </p>
        </div>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.02)_0%,rgba(5,5,5,0.36)_100%)]" />
      <div className="absolute inset-x-4 bottom-4 rounded-[1.25rem] bg-[rgb(5_5_5_/_0.62)] px-4 py-3 backdrop-blur-md">
        <h3 className="font-heading text-2xl text-[var(--cv-off-white)]">
          {title}
        </h3>
      </div>
    </article>
  );
}

export function GallerySection() {
  return (
    <section className="section-space" aria-labelledby="gallery-title">
      <div className="page-shell overflow-hidden rounded-[2.6rem] bg-[var(--cv-green)]  text-[var(--cv-off-white)] shadow-soft">
        <div className="bg-contour-lime relative px-6 py-12">
          <div className="mb-10 max-w-3xl">
            <SectionBadge invert className="mb-5">
              Community Gallery
            </SectionBadge>
            <h2
              id="gallery-title"
              className="font-heading text-[clamp(2.6rem,4vw,4.4rem)] leading-[0.95] tracking-[-0.04em]"
            >
              Moments From Our Community
            </h2>
            <p className="mt-5 max-w-2xl font-inter text-lg leading-8 text-white/82">
              Every act of service tells a story. Together, we can bring hope,
              support, and smiles to the Central Valley.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-4">
            {galleryItems.map((item) => (
              <div key={item.title} className={item.className}>
                <GalleryCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
