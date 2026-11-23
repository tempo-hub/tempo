export interface FAQ {
  question: string;
  answer: string;
}

export const GLOBAL_FAQS: FAQ[] = [
  {
    question: "What is the starting fare of a tempo traveller in Varanasi?",
    answer:
      "Our tempo traveller rental fare in Varanasi starts from an affordable ₹18/km for a 9-seater vehicle. We offer fixed transparent pricing with no hidden charges, making group travel budget-friendly and convenient.",
  },
  {
    question: "Why should I book a tempo traveller instead of multiple cars?",
    answer:
      "Booking a tempo traveller is more economical, comfortable, and practical than hiring multiple cars. Your entire group travels together, luggage stays in one vehicle, and the journey becomes more enjoyable and hassle-free.",
  },
  {
    question: "Which tempo traveller is best for family trips and pilgrimages?",
    answer:
      "For family trips, temple tours, and pilgrimages, our 9-seater and 12-seater tempo travellers are the most popular choices. They offer comfortable seating, AC travel, and enough luggage space for long journeys.",
  },
  {
    question:
      "Do you provide luxury tempo travellers for weddings and VIP travel?",
    answer:
      "Yes, we provide premium Maharaja and luxury tempo travellers with push-back seats, charging points, music system, spacious interiors, and elegant comfort—ideal for weddings, corporate groups, and VIP travel.",
  },
  {
    question: "Are your tempo traveller prices fixed or negotiable?",
    answer:
      "We offer fair and competitive market rates with transparent billing. For multi-day tours, wedding bookings, and large group travel, special discounted package pricing is available.",
  },
  {
    question: "Is driver charge included in the booking fare?",
    answer:
      "Yes, standard driver allowance is included in most route packages. Any extra night stay or special itinerary charges, if applicable, are discussed clearly before booking confirmation.",
  },
  {
    question: "Are your drivers experienced and verified?",
    answer:
      "Absolutely. Our drivers are experienced, professional, route-trained, and verified. They are familiar with major tourist, pilgrimage, and outstation routes for a safe and smooth journey.",
  },
  {
    question: "Can I book a tempo traveller for one day or same-day return?",
    answer:
      "Yes, we provide one-day rental, same-day return, local sightseeing, and outstation round-trip packages according to your travel plan and group size.",
  },
  {
    question: "Do all vehicles have AC and push-back seats?",
    answer:
      "Yes, most of our tempo travellers come with powerful air conditioning, comfortable push-back seats, charging points, and clean interiors for relaxed long-distance travel.",
  },
  {
    question: "How early should I book a tempo traveller to get the best fare?",
    answer:
      "We recommend booking 3 to 7 days in advance to get the best vehicle choice and lowest fare. During wedding season, holidays, and weekends, early booking is strongly advised.",
  },
  {
    question: "Can I get doorstep pickup and drop service?",
    answer:
      "Yes, we provide convenient doorstep pickup and drop service from home, hotel, railway station, airport, or any preferred location for maximum comfort.",
  },
  {
    question: "How do I confirm my booking quickly?",
    answer:
      "Booking is simple. Share your travel date, route, and group size on WhatsApp or call us directly. Once availability is confirmed, pay a small advance to secure your vehicle instantly.",
  },
];

export function generateRouteFaqs(
  origin: string,
  destination: string,
  distance?: number,
  duration?: string,
): FAQ[] {
  const distanceAnswer = distance
    ? `The route is listed as approximately ${distance} km. Actual distance can vary with the pickup point and chosen route.`
    : `The total distance depends on the exact pickup point and route selected.`;
  const durationAnswer = duration
    ? `The listed journey time is around ${duration}; traffic, stops and road conditions can change the actual travel time.`
    : `Travel time depends on traffic, stops and road conditions.`;

  return [
    {
      question: `What is the distance from ${origin} to ${destination}?`,
      answer: distanceAnswer,
    },
    {
      question: `How long does it take to travel from ${origin} to ${destination}?`,
      answer: durationAnswer,
    },
    {
      question: `How is the Tempo Traveller fare for ${origin} to ${destination} calculated?`,
      answer: `The quotation depends on the vehicle seating capacity, itinerary, trip duration and applicable distance. Confirm whether driver allowance, tolls, parking, permits and other charges are included before booking.`,
    },
    {
      question: `Can I request a one-way or round-trip Tempo Traveller from ${origin} to ${destination}?`,
      answer: `Share your travel dates, pickup and drop-off points, and whether you need a return journey. The team can confirm availability and provide a quotation for your itinerary.`,
    },
    {
      question: `Which Tempo Traveller size should I choose for ${origin} to ${destination}?`,
      answer: `Choose a vehicle based on your passenger count and luggage. Ask the booking team to confirm the available seating capacity and luggage space for your travel date.`,
    },
    {
      question: `What information is needed for a ${origin} to ${destination} quote?`,
      answer: `Provide your pickup point, destination, travel date, passenger count, preferred vehicle size, trip duration and any planned stops. These details help the team check availability and prepare a route-specific quotation.`,
    },
  ];
}

export function generatePerKmFareFAQs(
  startCity: string,
  destinationCity: string,
  vehicle: string,
) {
  return [
    {
      question: `What is the ${vehicle} per km fare from ${startCity} to ${destinationCity}?`,
      answer: `The ${vehicle} per km fare from ${startCity} to ${destinationCity} usually starts from ₹18 per kilometer. Final pricing depends on total distance, trip duration, toll tax, parking charges, and vehicle type.`,
    },

    {
      question: `Can I book ${vehicle} from ${startCity} to ${destinationCity} for a family trip?`,
      answer: `Yes, you can book ${vehicle} from ${startCity} to ${destinationCity} for family tours, group travel, weddings, corporate trips, and outstation journeys with professional drivers and comfortable seating.`,
    },

    {
      question: `Is driver allowance included in ${startCity} to ${destinationCity} fare?`,
      answer: `Driver charges are generally included for normal trips. However, for multi-day tours or long-distance routes from ${startCity} to ${destinationCity}, additional driver allowance may apply.`,
    },

    {
      question: `Which Tempo Traveller options are available for ${startCity} to ${destinationCity}?`,
      answer: `We provide 9 seater, 12 seater, 14 seater, 17 seater, 20 seater Maharaja Tempo Traveller and Force Urbania booking options for routes between ${startCity} and ${destinationCity}.`,
    },

    {
      question: `How can I book ${vehicle} from ${startCity} to ${destinationCity}?`,
      answer: `You can easily book ${vehicle} from ${startCity} to ${destinationCity} through WhatsApp, phone call, or online inquiry form by sharing your travel date and passenger details.`,
    },

    {
      question: `Is one-way booking available from ${startCity} to ${destinationCity}?`,
      answer: `Yes, one-way ${vehicle} booking is available from ${startCity} to ${destinationCity} on selected routes. Pricing may vary depending on route availability and return distance.`,
    },
  ];
}
