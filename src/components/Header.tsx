import { Leaf } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-foreground">
              TeaGuard
            </h1>
            <p className="text-xs text-muted-foreground">Assam Leaf Health</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground hidden sm:block">
            For Assam Tea Smallholders
          </span>
        </div>
      </div>
    </header>
  );
}
