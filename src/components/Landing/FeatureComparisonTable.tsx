import features from "@components/Landing/features.json";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@catalyst/table";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

const FeatureComparisonTable = () => {
  const renderEntry = (input: boolean | string | undefined) => {
    if (input === true) {
      return (
        <CheckCircleIcon className="text-emerald-500 w-6 h-6 mx-auto" />
      );
    }

    if (typeof input === "string") {
      return (
        <span className="text-xs text-amber-400 font-medium">
          {input}
        </span>
      );
    }

    return <span className="text-gray-600">—</span>;
  };

  return (
    <div className="flex justify-center">
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-x-scroll sm:overflow-hidden grow">
        <Table
          dense
          bleed
          grid
          striped
          className="ml-0 mr-0 [--gutter:theme(spacing.6)]"
        >
          <TableHead>
            <TableRow>
              <TableHeader className="text-center">Feature</TableHeader>
              <TableHeader className="text-center">
                Your Product
              </TableHeader>
              <TableHeader className="text-center">
                Other Systems
              </TableHeader>
            </TableRow>
          </TableHead>

          <TableBody>
            {features.features.map(({ feature, your_product, others }) => (
              <TableRow key={feature}>
                <TableCell className="text-zinc-400 text-wrap">
                  {feature}
                </TableCell>

                {/* <TableCell className="text-center"> */}
                <TableCell className="text-zinc-400 text-center">
                  {renderEntry(your_product)}
                </TableCell>

                <TableCell className="text-zinc-400 text-center">
                  {renderEntry(others)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default FeatureComparisonTable;