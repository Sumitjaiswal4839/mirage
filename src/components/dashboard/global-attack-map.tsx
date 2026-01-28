"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const locations = [
    { top: '30%', left: '20%', color: 'hsl(var(--chart-3))' }, // North America
    { top: '70%', left: '30%', color: 'hsl(var(--chart-3))' }, // South America
    { top: '35%', left: '50%', color: 'hsl(var(--destructive))' },    // Europe
    { top: '40%', left: '65%', color: 'hsl(var(--destructive))' },    // Asia
    { top: '50%', left: '80%', color: 'hsl(var(--destructive))' },    // East Asia
    { top: '60%', left: '55%', color: 'hsl(var(--accent))' }, // India/Middle East
  ];

export function GlobalAttackMap() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'global-attack-map');

  return (
    <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-black">
       {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt={mapImage.description}
          fill
          className="object-cover opacity-20"
          data-ai-hint={mapImage.imageHint}
        />
      ) : (
        <div className="w-full h-full bg-muted/10" />
      )}
      {locations.map((loc, i) => (
        <div
          key={i}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{
            top: loc.top,
            left: loc.left,
          }}
        >
          <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: loc.color, boxShadow: `0 0 10px 2px ${loc.color}` }} />
        </div>
      ))}
    </div>
  );
}
