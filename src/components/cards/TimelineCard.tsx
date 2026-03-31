"use client";

interface TimelineCardProps {
  data: {
    events: { date: string; title: string; description: string }[];
  };
}

export function TimelineCard({ data }: TimelineCardProps) {
  return (
    <div className="relative pl-6">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
      <div className="space-y-4">
        {data.events.map((event, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-6 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-foreground/30 bg-background" />
            <div>
              <span className="text-xs font-mono text-muted-foreground">{event.date}</span>
              <h4 className="text-sm font-medium mt-0.5">{event.title}</h4>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
