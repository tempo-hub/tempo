"use client";

import type { TaxiRoute } from "@/lib/data";
import { CheckCircle2, Route as RouteIcon, IndianRupee } from "lucide-react";

type Props = {
  route: TaxiRoute;
  fare: number;
  ratePerKm: number;
};

export function PricingSection({ route, fare, ratePerKm }: Props) {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-3">
            Route fare estimate
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Use this amount for comparison. Confirm the full itinerary,
            inclusions and any additional costs in your final quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Fare Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <IndianRupee className="w-5 h-5" />
                Estimated Round-Trip Fare
              </h3>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <div className="text-5xl font-bold text-slate-900 mb-2">
                  ₹{fare.toLocaleString()}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Base Fare</span>
                  <span className="font-semibold text-slate-900">
                    ₹{ratePerKm}/km
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Listed distance (one way)</span>
                  <span className="font-semibold text-slate-900">
                    {route.distance} km
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                  <span className="font-semibold text-slate-900">
                    Estimate
                  </span>
                  <span className="text-xl font-bold text-blue-600">
                    ₹{fare.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Calculation Breakdown */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-r from-slate-700 to-slate-800 px-6 py-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <RouteIcon className="w-5 h-5" />
                Fare Breakdown
              </h3>
            </div>

            <div className="p-6">
              <div className="bg-blue-50 rounded-xl p-4 mb-6">
                <div className="text-sm text-blue-800 font-medium mb-2">
                  Calculation Method
                </div>

                <div className="text-2xl font-bold text-blue-900">
                  {route.distance} km one way • ₹{ratePerKm}/km base rate
                </div>
                <div className="text-lg font-semibold text-blue-700 mt-2">
                  Estimated amount: ₹{fare.toLocaleString("en-IN")}
                </div>
                <p className="text-xs text-blue-600 mt-2">
                  The estimate applies the round-trip distance (minimum 250 km)
                  at the selected rate, plus a ₹500 base adjustment. Tolls,
                  parking, state taxes, driver allowance and other trip-specific
                  charges may be additional.
                </p>
              </div>

              <div className="text-sm text-slate-500 flex items-center justify-between">
                <span>Base Per kilometer rate</span>
                <span className="font-mono font-semibold">₹{ratePerKm}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Confirm Before Booking
            </h3>
          </div>

          <div className="p-6">
            <p className="text-slate-600">
              Ask for a written breakdown showing the vehicle rate, total
              kilometres, driver allowance, tolls, parking, applicable taxes
              and any night or permit charges for your journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
