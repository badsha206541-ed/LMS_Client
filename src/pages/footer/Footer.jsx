export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-4 py-3 text-xs text-muted-foreground">
      <div className="mx-auto flex max-w-full flex-col items-center gap-1 text-center md:flex-row md:justify-between">
        <p className="truncate">
          © {new Date().getFullYear()} Employdemy Solutions. All rights reserved.
        </p>

        <p className="text-[11px] md:text-xs">
          Unauthorized use or reproduction is prohibited.
        </p>
      </div>
    </footer>
  );
}
