import { useState } from "react";
import { Calculator, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { clsx } from "clsx";

const COST_PER_CREDIT = 1200;
const HOUSING_OPTIONS = [
  { label: "On-Campus Dorm", value: 12500 },
  { label: "Off-Campus Shared", value: 8500 },
  { label: "Living at Home", value: 0 },
];
const INSURANCE_OPTIONS = [
  { label: "University Plan", value: 2800 },
  { label: "Waive (Own Insurance)", value: 0 },
];

export function TuitionCalculator() {
  const [credits, setCredits] = useState(15);
  const [housingIndex, setHousingIndex] = useState(0);
  const [insuranceIndex, setInsuranceIndex] = useState(0);

  const tuitionCost = credits * COST_PER_CREDIT;
  const housingCost = HOUSING_OPTIONS[housingIndex].value;
  const insuranceCost = INSURANCE_OPTIONS[insuranceIndex].value;
  const totalCost = tuitionCost + housingCost + insuranceCost;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <Card className="mt-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-amber-900 font-serif text-lg">
          <Calculator className="w-5 h-5 text-amber-600" />
          Tuition Estimator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="credits" className="text-sm font-medium text-amber-800">
              Credits per Semester
            </Label>
            <span className="text-sm font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
              {credits} credits
            </span>
          </div>
          <Slider
            id="credits"
            data-testid="slider-credits"
            min={6}
            max={21}
            step={1}
            value={[credits]}
            onValueChange={(val) => setCredits(val[0])}
            className="py-2"
          />
          <p className="text-xs text-amber-700">
            {formatCurrency(COST_PER_CREDIT)} per credit × {credits} credits ={" "}
            <strong>{formatCurrency(tuitionCost)}</strong>
          </p>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium text-amber-800">Housing</Label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {HOUSING_OPTIONS.map((option, idx) => (
              <button
                key={option.label}
                data-testid={`button-housing-${idx}`}
                onClick={() => setHousingIndex(idx)}
                className={clsx(
                  "p-3 rounded-lg border text-left transition-all duration-200",
                  housingIndex === idx
                    ? "bg-amber-100 border-amber-400 ring-2 ring-amber-300"
                    : "bg-white border-amber-200 hover:border-amber-300"
                )}
              >
                <div className="font-medium text-sm text-amber-900">{option.label}</div>
                <div className="text-xs text-amber-600 mt-1">{formatCurrency(option.value)}/yr</div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium text-amber-800">Health Insurance</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {INSURANCE_OPTIONS.map((option, idx) => (
              <button
                key={option.label}
                data-testid={`button-insurance-${idx}`}
                onClick={() => setInsuranceIndex(idx)}
                className={clsx(
                  "p-3 rounded-lg border text-left transition-all duration-200",
                  insuranceIndex === idx
                    ? "bg-amber-100 border-amber-400 ring-2 ring-amber-300"
                    : "bg-white border-amber-200 hover:border-amber-300"
                )}
              >
                <div className="font-medium text-sm text-amber-900">{option.label}</div>
                <div className="text-xs text-amber-600 mt-1">{formatCurrency(option.value)}/yr</div>
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={totalCost}
          initial={{ scale: 0.95, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl p-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-xs uppercase tracking-wider font-medium">
                Estimated Annual Cost
              </p>
              <p className="text-2xl sm:text-3xl font-bold font-serif mt-1">
                {formatCurrency(totalCost)}
              </p>
            </div>
            <GraduationCap className="w-10 h-10 text-amber-200/50" />
          </div>
          <div className="mt-3 pt-3 border-t border-amber-500/30 grid grid-cols-3 gap-2 text-xs">
            <div>
              <span className="text-amber-200">Tuition</span>
              <p className="font-semibold">{formatCurrency(tuitionCost)}</p>
            </div>
            <div>
              <span className="text-amber-200">Housing</span>
              <p className="font-semibold">{formatCurrency(housingCost)}</p>
            </div>
            <div>
              <span className="text-amber-200">Insurance</span>
              <p className="font-semibold">{formatCurrency(insuranceCost)}</p>
            </div>
          </div>
        </motion.div>

        <p className="text-xs text-amber-600 text-center">
          This is an estimate only. Actual costs may vary based on meal plans, fees, and course materials.
        </p>
      </CardContent>
    </Card>
  );
}
