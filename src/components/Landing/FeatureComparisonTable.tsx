import features from "@components/Landing/features.json";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

const headerCellClassName =
  "border-b border-b-overlay/10 border-l border-l-overlay/5 px-4 py-2 text-center font-medium first:border-l-0 first:pl-6 last:pr-6";

const cellClassName =
  "border-l border-l-overlay/5 px-4 py-2.5 text-zinc-600 dark:text-zinc-400 first:border-l-0 first:pl-6 last:pr-6";

const FeatureComparisonTable = () => {
  const renderEntry = (input: boolean | string | undefined) => {
    if (input === true) {
      return <CheckCircleIcon className="mx-auto h-6 w-6 text-emerald-500" />;
    }

    if (typeof input === "string") {
      return (
        <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
          {input}
        </span>
      );
    }

    return <span className="text-gray-500 dark:text-gray-600">—</span>;
  };

  return (
    <div className="flex justify-center">
      <div className="grow overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="min-w-full whitespace-nowrap text-left text-sm/6">
          <thead className="text-muted-foreground">
            <tr>
              <th className={headerCellClassName}>Feature</th>
              <th className={headerCellClassName}>Gately</th>
              <th className={headerCellClassName}>Other Systems</th>
            </tr>
          </thead>

          <tbody>
            {features.features.map(({ feature, your_product, others }) => (
              <tr key={feature} className="even:bg-overlay/[2.5%]">
                <td className={`${cellClassName} text-wrap`}>{feature}</td>
                <td className={`${cellClassName} text-center`}>
                  {renderEntry(your_product)}
                </td>
                <td className={`${cellClassName} text-center`}>
                  {renderEntry(others)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FeatureComparisonTable;
