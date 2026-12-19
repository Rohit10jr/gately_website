const markSizes = {
  sm: "h-7 w-7 rounded-lg text-sm",
  lg: "h-32 w-32 rounded-3xl text-6xl",
};

export const Logo = ({
  size = "sm",
  showName = true,
  nameClassName = "text-foreground",
}: {
  size?: keyof typeof markSizes;
  showName?: boolean;
  nameClassName?: string;
}) => (
  <span className="flex items-center gap-2">
    <span
      aria-hidden="true"
      className={`flex flex-none items-center justify-center bg-gradient-to-br from-sky-400 to-blue-600 font-bold text-white shadow-md ${markSizes[size]}`}
    >
      G
    </span>
    {showName && (
      <span className={`text-lg font-bold tracking-tight ${nameClassName}`}>
        Gately
      </span>
    )}
  </span>
);
