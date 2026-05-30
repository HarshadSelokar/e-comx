type LoadingProps = {
  label?: string;
};

export function Loading({ label = "Loading" }: LoadingProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-200 border-t-slate-950 dark:border-slate-800 dark:border-t-slate-100" />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
