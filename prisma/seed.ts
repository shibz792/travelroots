import type { Prisma } from "../src/generated/prisma/client";
import { prisma } from "../src/lib/db";
import { tours } from "../src/data/tours";
import { blogPosts } from "../src/data/blog";
import { galleryImages } from "../src/data/gallery";
import { testimonials, siteConfig } from "../src/data/site";

async function main() {
  for (const tour of tours) {
    const { slug, priceTiers, itinerary, ...data } = tour;
    const jsonFields = {
      priceTiers: priceTiers as unknown as Prisma.InputJsonValue | undefined,
      itinerary: itinerary as unknown as Prisma.InputJsonValue,
    };
    await prisma.tour.upsert({
      where: { slug },
      create: { slug, ...data, ...jsonFields },
      update: { ...data, ...jsonFields },
    });
  }

  for (const post of blogPosts) {
    const { slug, date, ...data } = post;
    await prisma.blogPost.upsert({
      where: { slug },
      create: { slug, date: new Date(date), ...data },
      update: { date: new Date(date), ...data },
    });
  }

  await prisma.galleryImage.deleteMany();
  await prisma.galleryImage.createMany({
    data: galleryImages.map((image, index) => ({ ...image, sortOrder: index })),
  });

  await prisma.testimonial.deleteMany();
  await prisma.testimonial.createMany({ data: testimonials });

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    create: {
      id: 1,
      name: siteConfig.name,
      tagline: siteConfig.tagline,
      description: siteConfig.description,
      foundedYear: siteConfig.foundedYear,
      address: siteConfig.contact.address,
      phone1: siteConfig.contact.phones[0],
      phone2: siteConfig.contact.phones[1] ?? null,
      email: siteConfig.contact.email,
      hoursWeekday: siteConfig.contact.hours[0]?.time ?? "",
      hoursSaturday: siteConfig.contact.hours[1]?.time ?? "",
      facebook: siteConfig.social.facebook,
      instagram: siteConfig.social.instagram,
      linkedin: siteConfig.social.linkedin,
    },
    update: {},
  });

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
