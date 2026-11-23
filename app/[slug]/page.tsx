import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CITY_HUBS,
  CITY_HUBS_WITH_LOCATIONS,
  ROUTES,
  VEHICLES,
} from "@/lib/data";
import { CITY_GUIDES } from "@/lib/cityGuides";
import { isSecondaryFareSlug } from "@/lib/routeCanonical";
import CityTemplate from "../components/templates/CityTemplate";
import VehicleTemplate from "../components/templates/VehicleTemplate";

interface CityPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return [
    ...CITY_HUBS.map((city) => ({
      slug: city.slug,
    })),
    ...VEHICLES.map((vehicle) => ({
      slug: vehicle.slug,
    })),
  ];
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { slug } = await params;

  const vehicle = VEHICLES.find((item) => item.slug === slug);
  if (vehicle) {
    return {
      title: `${vehicle.name} on Rent in Varanasi`,
      description: `Book a ${vehicle.name}. ${vehicle.seating} seating, starting at ₹${vehicle.perKmRate}/km. Contact us for a quote.`,
      alternates: {
        canonical: `/${vehicle.slug}`,
      },
    };
  }

  const city = CITY_HUBS.find(
    (item) => item.slug === slug
  );

  if (!city) {
    return {
      title: "Tempo Traveller",
    };
  }

  return {
    title: `Tempo Traveller Hire in ${city.name} | Yatra Tempo Traveller`,
    description: city.desc,

    alternates: {
      canonical: `/${city.slug}`,
    },

    openGraph: {
      title: `Tempo Traveller Hire in ${city.name} | Yatra Tempo Traveller`,
      description: city.desc,
      url: `/${city.slug}`,
      siteName: "Yatra Tempo Traveller",
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function CityPage({
  params,
}: CityPageProps) {
  const { slug } = await params;

  const vehicle = VEHICLES.find((item) => item.slug === slug);
  if (vehicle) {
    return <VehicleTemplate vehicle={vehicle} />;
  }

  const city = CITY_HUBS_WITH_LOCATIONS.find(
    (item) => item.slug === slug
  );

  if (!city) {
    notFound();
  }

  const cityRoutes = ROUTES.filter(
    (route) =>
      route.origin.trim().toLowerCase() === city.name.trim().toLowerCase() &&
      !isSecondaryFareSlug(route.slug),
  )
    .slice(0, 7)
    .map((route) => ({
      routeSlug: route.slug,
      origin: route.origin,
      destination: route.destination,
      distanceKm: route.distance,
      durationHrs: route.duration,
      description: route.description,
      highlights: route.highlights,
    }));

  return (
    <CityTemplate
      city={city}
      routes={cityRoutes}
      guide={CITY_GUIDES[city.name]}
    />
  );
}