export function TrustLogoMarquee() {
  const clients = [
    "Top Speed Cincy",
    "Rigdon Fitness",
    "The Wehrung Family",
    "Cincinnati Businesses",
    "Local Families",
    "Top Speed Cincy",
    "Rigdon Fitness",
    "The Wehrung Family",
  ];

  return (
    <div className="w-full bg-gradient-to-b from-background/50 to-background py-12 overflow-hidden border-y border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-sm font-semibold text-muted-foreground text-center mb-8 tracking-wide uppercase">
          Trusted By
        </h3>
        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {clients.map((client, index) => (
              <div
                key={index}
                className="mx-8 flex items-center justify-center"
              >
                <span className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors">
                  {client}
                </span>
              </div>
            ))}
          </div>
          <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap">
            {clients.map((client, index) => (
              <div
                key={index}
                className="mx-8 flex items-center justify-center"
              >
                <span className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
