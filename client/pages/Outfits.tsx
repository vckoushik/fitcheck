import { useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sparkles,
  Heart,
  Share2,
  Plus,
  Filter,
  Search,
  Trash2,
  Star,
  Cloud,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";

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
}

const OCCASIONS = [
  "All",
  "Casual",
  "Work",
  "Party",
  "Romantic",
  "Sports",
  "Beach",
  "Formal",
];

const VIBES = ["All", "Minimalist", "Bold", "Classy", "Edgy", "Comfy", "Trendy"];

const SEASONS = ["All", "Spring", "Summer", "Fall", "Winter"];

export default function Outfits() {
  const [outfits, setOutfits] = useState<Outfit[]>([
    {
      id: "1",
      name: "Casual Monday",
      items: ["Blue Denim Jacket", "White T-Shirt", "Black Jeans"],
      occasion: "Casual",
      saved: true,
      season: "Spring",
      vibe: "Minimalist",
      color: "Blue",
      images: [
        "https://images.unsplash.com/photo-1595521624446-ce5ea1a4b1e9?w=500&h=500&fit=crop",
      ],
    },
    {
      id: "2",
      name: "Evening Elegance",
      items: ["Red Floral Dress", "Black Heels"],
      occasion: "Party",
      saved: true,
      season: "Summer",
      vibe: "Bold",
      color: "Red",
      images: [
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=500&fit=crop",
      ],
    },
    {
      id: "3",
      name: "Summer Breeze",
      items: ["White T-Shirt", "Denim Shorts"],
      occasion: "Casual",
      saved: false,
      season: "Summer",
      vibe: "Comfy",
      color: "White",
      images: [
        "https://images.unsplash.com/photo-1490885578519-c21cc028cb29?w=500&h=500&fit=crop",
      ],
    },
    {
      id: "4",
      name: "Office Ready",
      items: ["Gray Blazer", "White Shirt", "Black Trousers"],
      occasion: "Work",
      saved: true,
      season: "Fall",
      vibe: "Classy",
      color: "Gray",
      images: [
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=500&fit=crop",
      ],
    },
  ]);

  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [selectedVibe, setSelectedVibe] = useState("All");
  const [selectedSeason, setSelectedSeason] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState<"saved" | "all">("all");

  const filteredOutfits = outfits.filter((outfit) => {
    const matchOccasion =
      selectedOccasion === "All" || outfit.occasion === selectedOccasion;
    const matchVibe = selectedVibe === "All" || outfit.vibe === selectedVibe;
    const matchSeason = selectedSeason === "All" || outfit.season === selectedSeason;
    const matchSearch =
      outfit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      outfit.items.some((item) =>
        item.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchSaved = filterMode === "all" || outfit.saved;

    return matchOccasion && matchVibe && matchSeason && matchSearch && matchSaved;
  });

  const handleSaveOutfit = (id: string) => {
    setOutfits(
      outfits.map((outfit) =>
        outfit.id === id ? { ...outfit, saved: !outfit.saved } : outfit
      )
    );
  };

  const handleDeleteOutfit = (id: string) => {
    setOutfits(outfits.filter((outfit) => outfit.id !== id));
  };

  return (
    <MainLayout>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-secondary/5 via-transparent to-accent/5 border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-20">
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Fit Recommendations
              </h1>
            </div>
            <p className="text-foreground/60 text-lg max-w-2xl">
              Create, save, and manage your outfit combinations. Get smart
              recommendations based on your preferences and selected items.
            </p>

            <Button size="lg" className="w-full sm:w-auto group bg-secondary hover:bg-secondary-dark">
              <Plus className="w-4 h-4 mr-2" />
              Create New Outfit
            </Button>
          </div>
        </div>
      </section>

      {/* Recommendation Tips */}
      <section className="border-b border-border bg-secondary/5">
        <div className="container max-w-6xl mx-auto px-4 py-8 sm:py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="flex gap-3 items-start">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                <Filter className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base">Filter Outfits</h3>
                <p className="text-xs sm:text-sm text-foreground/60">
                  Find outfits by occasion, vibe, or season
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                <Sparkles className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base">Get Recommendations</h3>
                <p className="text-xs sm:text-sm text-foreground/60">
                  AI suggests combinations based on your items
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                <Heart className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base">Save Favorites</h3>
                <p className="text-xs sm:text-sm text-foreground/60">
                  Save your favorite combinations for later
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Controls */}
      <section className="border-b border-border bg-muted/30">
        <div className="container max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <Input
              type="text"
              placeholder="Search outfits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterMode("all")}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                filterMode === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground/70 hover:bg-muted-foreground/10"
              )}
            >
              All Outfits
            </button>
            <button
              onClick={() => setFilterMode("saved")}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1",
                filterMode === "saved"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-foreground/70 hover:bg-muted-foreground/10"
              )}
            >
              <Heart className="w-4 h-4" />
              Saved
            </button>
          </div>

          {/* Occasion Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Occasion
            </label>
            <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:overflow-x-auto pb-2">
              {OCCASIONS.map((occasion) => (
                <button
                  key={occasion}
                  onClick={() => setSelectedOccasion(occasion)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                    selectedOccasion === occasion
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-muted hover:bg-muted-foreground/10 text-foreground/70"
                  )}
                >
                  {occasion}
                </button>
              ))}
            </div>
          </div>

          {/* Vibe Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Vibe
            </label>
            <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:overflow-x-auto pb-2">
              {VIBES.map((vibe) => (
                <button
                  key={vibe}
                  onClick={() => setSelectedVibe(vibe)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                    selectedVibe === vibe
                      ? "bg-secondary text-secondary-foreground shadow-md"
                      : "bg-muted hover:bg-muted-foreground/10 text-foreground/70"
                  )}
                >
                  {vibe}
                </button>
              ))}
            </div>
          </div>

          {/* Season Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Cloud className="w-4 h-4" />
              Season
            </label>
            <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:overflow-x-auto pb-2">
              {SEASONS.map((season) => (
                <button
                  key={season}
                  onClick={() => setSelectedSeason(season)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                    selectedSeason === season
                      ? "bg-accent text-accent-foreground shadow-md"
                      : "bg-muted hover:bg-muted-foreground/10 text-foreground/70"
                  )}
                >
                  {season}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <p className="text-sm text-foreground/60">
              {filteredOutfits.length} outfit{filteredOutfits.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </section>

      {/* Outfits Grid */}
      <section className="py-8 sm:py-12">
        <div className="container max-w-6xl mx-auto px-4">
          {filteredOutfits.length === 0 ? (
            <div className="text-center py-12 sm:py-16">
              <Sparkles className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
              <p className="text-foreground/60 text-lg">
                No outfits found. Create your first outfit!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredOutfits.map((outfit) => (
                <div
                  key={outfit.id}
                  className="group bg-card rounded-lg border border-border overflow-hidden hover:border-secondary/50 hover:shadow-xl transition-all duration-300"
                >
                  {/* Image Container */}
                  <Link
                    to={`/outfits/${outfit.id}`}
                    className="relative aspect-square overflow-hidden bg-muted block"
                  >
                    <img
                      src={outfit.images[0]}
                      alt={outfit.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleSaveOutfit(outfit.id)}
                        className="group/btn"
                      >
                        <Heart
                          className={cn(
                            "w-4 h-4 group-hover/btn:scale-110 transition-transform",
                            outfit.saved ? "fill-current" : ""
                          )}
                        />
                      </Button>
                      <Button size="sm" variant="secondary">
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteOutfit(outfit.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Save Badge */}
                    {outfit.saved && (
                      <div className="absolute top-3 right-3">
                        <div className="flex items-center gap-1 px-2 py-1 bg-accent rounded-full text-xs font-semibold text-accent-foreground shadow-lg">
                          <Heart className="w-3 h-3 fill-current" />
                          Saved
                        </div>
                      </div>
                    )}
                  </Link>

                  {/* Content */}
                  <div className="p-4 sm:p-6 space-y-4">
                    <div>
                      <h3 className="font-bold text-lg sm:text-xl mb-2">
                        {outfit.name}
                      </h3>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-medium">
                          <Calendar className="w-3 h-3" />
                          {outfit.occasion}
                        </span>
                        {outfit.vibe && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-medium">
                            <Star className="w-3 h-3" />
                            {outfit.vibe}
                          </span>
                        )}
                        {outfit.season && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-medium">
                            <Cloud className="w-3 h-3" />
                            {outfit.season}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Items List */}
                    <div className="space-y-2 border-t border-border pt-4">
                      <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide">
                        Items in this outfit
                      </p>
                      <ul className="space-y-1">
                        {outfit.items.map((item, i) => (
                          <li key={i} className="text-sm text-foreground/70 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2 flex-col">
                      <Link to={`/outfits/${outfit.id}`} className="block">
                        <Button className="w-full">
                          View Details
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => handleSaveOutfit(outfit.id)}
                      >
                        <Heart
                          className={cn(
                            "w-4 h-4 mr-1",
                            outfit.saved ? "fill-current text-accent" : ""
                          )}
                        />
                        {outfit.saved ? "Saved" : "Save"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
