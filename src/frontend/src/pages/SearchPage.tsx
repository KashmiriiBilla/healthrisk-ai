import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSearchPatients } from "../hooks/usePatients";
import {
  getOverallRiskClass,
  getRiskBadgeClass,
  getRiskLevelLabel,
} from "../types/patient";
import type { PatientRecord } from "../types/patient";

function RiskDetailCard({ record }: { record: PatientRecord }) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden"
    >
      <div className="mx-4 mb-4 bg-muted/40 rounded-xl p-4 border border-border">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Risk Breakdown
        </h4>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm mb-4">
          <div>
            <p className="text-muted-foreground text-xs">Diabetes Risk</p>
            <p
              className={`font-semibold ${getOverallRiskClass(record.report.diabetes)}`}
            >
              {getRiskLevelLabel(record.report.diabetes)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Hypertension Risk</p>
            <p
              className={`font-semibold ${getOverallRiskClass(record.report.hypertension)}`}
            >
              {getRiskLevelLabel(record.report.hypertension)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Obesity Risk</p>
            <p
              className={`font-semibold ${getOverallRiskClass(record.report.obesity)}`}
            >
              {getRiskLevelLabel(record.report.obesity)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Heart Disease Risk</p>
            <p
              className={`font-semibold ${getOverallRiskClass(record.report.heartDisease)}`}
            >
              {getRiskLevelLabel(record.report.heartDisease)}
            </p>
          </div>
        </div>
        <div className="border-t border-border pt-3">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            Vitals
          </h4>
          <div className="grid grid-cols-3 gap-x-4 gap-y-2 text-sm">
            <div>
              <p className="text-muted-foreground text-xs">Age</p>
              <p className="font-medium text-foreground">
                {record.patient.age.toString()} yrs
              </p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Glucose</p>
              <p className="font-medium text-foreground">
                {record.patient.glucose} mg/dL
              </p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Blood Pressure</p>
              <p className="font-medium text-foreground">
                {record.patient.bloodPressure.toString()} mmHg
              </p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">BMI</p>
              <p className="font-medium text-foreground">
                {record.patient.bmi.toFixed(1)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Cholesterol</p>
              <p className="font-medium text-foreground">
                {record.patient.cholesterol} mg/dL
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Debounce the search query — 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Reset expanded card when query changes
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional reset on debounced query change
  useEffect(() => {
    setExpandedId(null);
  }, [debouncedQuery]);

  const { data: results, isLoading } = useSearchPatients(debouncedQuery);

  const isEmpty = !debouncedQuery;
  const noResults =
    debouncedQuery && !isLoading && (!results || results.length === 0);

  return (
    <div data-ocid="search.page">
      <div className="mb-6">
        <h1 className="font-display font-bold text-primary text-2xl">
          Search Patients
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Find patient records by name and view their risk breakdown.
        </p>
      </div>

      {/* Search input */}
      <div className="relative mb-6" data-ocid="search.search_input">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search patients by name..."
          aria-label="Search patients by name"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-smooth placeholder:text-muted-foreground"
        />
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div className="flex flex-col gap-3" data-ocid="search.loading_state">
          {["a", "b", "c"].map((k) => (
            <Skeleton key={k} className="h-20 rounded-xl" />
          ))}
        </div>
      )}

      {/* Prompt when no query entered */}
      <AnimatePresence mode="wait">
        {isEmpty && !isLoading && (
          <motion.div
            key="prompt"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center justify-center py-20 text-center"
            data-ocid="search.prompt_state"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Search size={28} className="text-primary" />
            </div>
            <h3 className="font-display font-semibold text-foreground text-lg">
              Search for a patient
            </h3>
            <p className="text-muted-foreground text-sm mt-1 max-w-xs">
              Enter a name to search for patients
            </p>
          </motion.div>
        )}

        {/* No results */}
        {noResults && (
          <motion.div
            key="no-results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center justify-center py-20 text-center"
            data-ocid="search.empty_state"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Search size={28} className="text-muted-foreground" />
            </div>
            <h3 className="font-display font-semibold text-foreground text-lg">
              No results found
            </h3>
            <p className="text-muted-foreground text-sm mt-1 max-w-xs">
              No patients found matching "{debouncedQuery}"
            </p>
          </motion.div>
        )}

        {/* Results list */}
        {!isEmpty && !isLoading && results && results.length > 0 && (
          <motion.div
            key={debouncedQuery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-ocid="search.results.list"
          >
            <p className="text-sm text-muted-foreground mb-3">
              {results.length} result{results.length !== 1 ? "s" : ""} for "
              {debouncedQuery}"
            </p>
            <div className="flex flex-col gap-3">
              {results.map((record, i) => {
                const id = record.patient.id.toString();
                const isExpanded = expandedId === id;
                return (
                  <motion.div
                    key={id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.06 }}
                    className="card-elevated overflow-hidden"
                    data-ocid={`search.result.item.${i + 1}`}
                  >
                    {/* Card header row */}
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : id)}
                      data-ocid={`search.result.toggle.${i + 1}`}
                      className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-muted/30 transition-smooth"
                      aria-expanded={isExpanded}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-foreground truncate">
                            {record.patient.name}
                          </h3>
                          <Badge
                            className={getRiskBadgeClass(record.report.overall)}
                            variant="outline"
                          >
                            {getRiskLevelLabel(record.report.overall)}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Age {record.patient.age.toString()} · Glucose{" "}
                          {record.patient.glucose} mg/dL · BP{" "}
                          {record.patient.bloodPressure.toString()} mmHg · BMI{" "}
                          {record.patient.bmi.toFixed(1)}
                        </p>
                      </div>
                      <div className="shrink-0 text-muted-foreground">
                        {isExpanded ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </div>
                    </button>

                    {/* Expandable detail panel */}
                    <AnimatePresence>
                      {isExpanded && (
                        <RiskDetailCard key={`detail-${id}`} record={record} />
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
