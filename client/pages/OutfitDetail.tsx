import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Share2,
  Trash2,
  ArrowLeft,
  Calendar,
  Sparkles,
  Cloud,
  Info,
  Plus,
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface OutfitItem {
  id: string;
  name: string;
  category: string;
  color: string;
  image: string;
  metadata?: {
    size?: string;
    material?: string;
    season?: string;
  };
}

interface Outfit {
  id: string;
  name: string;
  items: string[];
  occasion: string;
  saved: boolean;
  images: string[];
  color?: string;
  season?: string;
  vibe?: string;
  itemDetails?: OutfitItem[];
}

// Mock outfit data - in real app would come from state management/API
const OUTFIT_DATA: Record<string, Outfit> = {
  "1": {
    id: "1",
    name: "Casual Monday",
    items: ["Blue Denim Jacket", "White T-Shirt", "Black Jeans"],
    occasion: "Casual",
    saved: true,
    season: "Spring",
    vibe: "Minimalist",
    color: "Blue",
    images: [
      "https://images.unsplash.com/photo-1595521624446-ce5ea1a4b1e9?w=800&h=800&fit=crop",
    ],
    itemDetails: [
      {
        id: "1",
        name: "Blue Denim Jacket",
        category: "Outerwear",
        color: "Blue",
        image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop",
        metadata: { size: "M", material: "Cotton", season: "Spring" },
      },
      {
        id: "2",
        name: "White T-Shirt",
        category: "Tops",
        color: "White",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        metadata: { size: "M", material: "Cotton", season: "Summer" },
      },
      {
        id: "3",
        name: "Black Jeans",
        category: "Bottoms",
        color: "Black",
        image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=400&fit=crop",
        metadata: { size: "32", material: "Denim", season: "Fall" },
      },
    ],
  },
  "2": {
    id: "2",
    name: "Evening Elegance",
    items: ["Red Floral Dress", "Black Heels"],
    occasion: "Party",
    saved: true,
    season: "Summer",
    vibe: "Bold",
    color: "Red",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&h=800&fit=crop",
    ],
    itemDetails: [
      {
        id: "4",
        name: "Red Floral Dress",
        category: "Dresses",
        color: "Red",
        image: "https://images.unsplash.com/photo-1553618929-d2229824c923?w=400&h=400&fit=crop",
        metadata: { size: "S", material: "Polyester", season: "Summer" },
      },
      {
        id: "5",
        name: "Black Heels",
        category: "Shoes",
        color: "Black",
        image: "https://images.unsplash.com/photo-1633289715271-d90a73c7d4cb?w=400&h=400&fit=crop",
        metadata: { size: "7", material: "Leather", season: "Summer" },
      },
    ],
  },
  "3": {
    id: "3",
    name: "Summer Breeze",
    items: ["White T-Shirt", "Denim Shorts"],
    occasion: "Casual",
    saved: false,
    season: "Summer",
    vibe: "Comfy",
    color: "White",
    images: [
      "https://images.unsplash.com/photo-1490885578519-c21cc028cb29?w=800&h=800&fit=crop",
    ],
    itemDetails: [
      {
        id: "2",
        name: "White T-Shirt",
        category: "Tops",
        color: "White",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        metadata: { size: "M", material: "Cotton", season: "Summer" },
      },
      {
        id: "6",
        name: "Denim Shorts",
        category: "Bottoms",
        color: "Blue",
        image: "https://images.unsplash.com/photo-1591195853898-74fb8c82a9b4?w=400&h=400&fit=crop",
        metadata: { size: "M", material: "Denim", season: "Summer" },
      },
    ],
  },
  "4": {
    id: "4",
    name: "Office Ready",
    items: ["Gray Blazer", "White Shirt", "Black Trousers"],
    occasion: "Work",
    saved: true,
    season: "Fall",
    vibe: "Classy",
    color: "Gray",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&h=800&fit=crop",
    ],
    itemDetails: [
      {
        id: "7",
        name: "Gray Blazer",
        category: "Outerwear",
        color: "Gray",
        image: "https://images.unsplash.com/photo-1594938898243-a6b94f11d4ee?w=400&h=400&fit=crop",
        metadata: { size: "M", material: "Wool", season: "Fall" },
      },
      {
        id: "8",
        name: "White Shirt",
        category: "Tops",
        color: "White",
        image: "https://images.unsplash.com/photo-1551126426-dad6f3009fbb?w=400&h=400&fit=crop",
        metadata: { size: "M", material: "Cotton", season: "Fall" },
      },
      {
        id: "9",
        name: "Black Trousers",
        category: "Bottoms",
        color: "Black",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop",
        metadata: { size: "32", material: "Wool", season: "Fall" },
      },
    ],
  },
};

export default function OutfitDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [outfit, setOutfit] = useState<Outfit | null>(
    id && OUTFIT_DATA[id] ? OUTFIT_DATA[id] : null
  );
  const [saved, setSaved] = useState(outfit?.saved || false);

  // Scroll to top when component mounts or ID changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!outfit) {
    return (
      <MainLayout>
        <section className="container max-w-6xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground/60">
            Outfit not found
          </h1>
          <Button
            onClick={() => navigate("/outfits")}
            variant="outline"
            className="mt-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Outfits
          </Button>
        </section>
      </MainLayout>
    );
  }

  const handleSave = () => {
    setSaved(!saved);
  };

  const handleShare = () => {
    alert("Share functionality - coming soon!");
  };

  const handleDelete = () => {
    if (confirm("Delete this outfit?")) {
      navigate("/outfits");
    }
  };

  return (
    <MainLayout>
      {/* Back Button */}
      <div className="border-b border-border sticky top-16 z-40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container max-w-6xl mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/outfits")}
            className="my-3"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Recommendations
          </Button>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Left Column - Image */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Outfit Image */}
            <div className="relative rounded-2xl overflow-hidden bg-muted aspect-square lg:aspect-auto lg:h-[600px]">
              <img
                src={outfit.images[0]}
                alt={outfit.name}
                className="w-full h-full object-cover"
              />

              {/* Save Badge */}
              {saved && (
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-2 px-3 py-2 bg-accent rounded-full text-xs font-semibold text-accent-foreground shadow-lg backdrop-blur-sm bg-accent/90">
                    <Heart className="w-4 h-4 fill-current" />
                    Saved
                  </div>
                </div>
              )}
            </div>

            {/* Items Breakdown Grid */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Items in this Outfit</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {outfit.itemDetails?.map((item) => (
                  <div
                    key={item.id}
                    className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all group"
                  >
                    {/* Item Image */}
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Info className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Item Info */}
                    <div className="p-3 sm:p-4 space-y-2">
                      <h3 className="font-semibold text-sm line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-xs text-foreground/60">
                        {item.category}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                          {item.color}
                        </span>
                        {item.metadata?.size && (
                          <span className="inline-flex items-center px-2 py-1 bg-muted text-foreground/70 text-xs rounded-full">
                            {item.metadata.size}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6">
            {/* Title and Description */}
            <div className="space-y-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                  {outfit.name}
                </h1>
                <p className="text-foreground/60 text-base">
                  A perfect {outfit.occasion.toLowerCase()} outfit with a{" "}
                  {outfit.vibe?.toLowerCase()} vibe.
                </p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-1">
                {/* Occasion */}
                <div className="bg-secondary/10 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-secondary font-semibold text-sm">
                    <Calendar className="w-4 h-4" />
                    Occasion
                  </div>
                  <p className="text-foreground font-medium">{outfit.occasion}</p>
                </div>

                {/* Vibe */}
                {outfit.vibe && (
                  <div className="bg-secondary/10 rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-secondary font-semibold text-sm">
                      <Sparkles className="w-4 h-4" />
                      Vibe
                    </div>
                    <p className="text-foreground font-medium">{outfit.vibe}</p>
                  </div>
                )}

                {/* Season */}
                {outfit.season && (
                  <div className="bg-secondary/10 rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-secondary font-semibold text-sm">
                      <Cloud className="w-4 h-4" />
                      Season
                    </div>
                    <p className="text-foreground font-medium">{outfit.season}</p>
                  </div>
                )}

                {/* Color Palette */}
                {outfit.color && (
                  <div className="bg-secondary/10 rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-secondary font-semibold text-sm">
                      <div className="w-3 h-3 rounded-full bg-secondary" />
                      Color
                    </div>
                    <p className="text-foreground font-medium">{outfit.color}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Items Count */}
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 space-y-2">
              <p className="text-sm text-foreground/60">Total Items</p>
              <p className="text-3xl font-bold text-primary">
                {outfit.itemDetails?.length || outfit.items.length}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleSave}
                size="lg"
                className={cn("w-full", saved && "bg-accent hover:bg-accent")}
              >
                <Heart
                  className={cn("w-4 h-4 mr-2", saved && "fill-current")}
                />
                {saved ? "Saved" : "Save Outfit"}
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <Button onClick={handleShare} variant="outline" size="lg">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button onClick={handleDelete} variant="destructive" size="lg">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>

            {/* Create Similar */}
            <Button variant="outline" size="lg" className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Create Similar
            </Button>

            {/* Item Details Section */}
            <div className="bg-muted/30 rounded-xl p-4 sm:p-6 space-y-4">
              <h3 className="font-bold text-lg">About This Outfit</h3>

              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-foreground/60 uppercase mb-2">
                    Pieces Included
                  </p>
                  <ul className="space-y-2">
                    {outfit.itemDetails?.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start gap-2 text-sm text-foreground/70"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-xs text-foreground/50">
                            {item.category} • {item.color}
                            {item.metadata?.size ? ` • Size ${item.metadata.size}` : ""}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {outfit.itemDetails?.some((item) => item.metadata?.material) && (
                  <div>
                    <p className="text-xs font-semibold text-foreground/60 uppercase mb-2">
                      Materials
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {outfit.itemDetails
                        ?.filter((item) => item.metadata?.material)
                        .map((item) => (
                          <span
                            key={item.id}
                            className="px-2 py-1 bg-muted rounded-full text-xs text-foreground/70"
                          >
                            {item.metadata?.material}
                          </span>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Outfits Section */}
      <section className="border-t border-border mt-12 sm:mt-16 py-12 sm:py-16 bg-muted/20">
        <div className="container max-w-6xl mx-auto px-4 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              Similar Outfits
            </h2>
            <p className="text-foreground/60">
              You might also like these {outfit.occasion.toLowerCase()} looks
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="aspect-square bg-muted overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-1595521${
                      624400 + i * 100
                    }-ce5ea1a4b1e9?w=400&h=400&fit=crop`}
                    alt="Similar outfit"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">Similar Look {i}</h3>
                  <p className="text-sm text-foreground/60 mb-3">
                    {outfit.occasion} • {outfit.vibe}
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Outfit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
