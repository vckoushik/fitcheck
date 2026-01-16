import { useState } from "react";
import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Upload,
  Trash2,
  Tag,
  Plus,
  Grid3x3,
  List,
  Filter,
  Search,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ClothingItem {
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

const CATEGORIES = [
  "All Items",
  "Tops",
  "Bottoms",
  "Dresses",
  "Outerwear",
  "Accessories",
  "Shoes",
];

const COLORS = [
  "All Colors",
  "Black",
  "White",
  "Gray",
  "Blue",
  "Red",
  "Green",
  "Pink",
  "Brown",
  "Neutral",
];

export default function Closet() {
  const [items, setItems] = useState<ClothingItem[]>([
    {
      id: "1",
      name: "Blue Denim Jacket",
      category: "Outerwear",
      color: "Blue",
      image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
      metadata: { size: "M", material: "Cotton", season: "Spring" },
    },
    {
      id: "2",
      name: "White T-Shirt",
      category: "Tops",
      color: "White",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
      metadata: { size: "M", material: "Cotton", season: "Summer" },
    },
    {
      id: "3",
      name: "Black Jeans",
      category: "Bottoms",
      color: "Black",
      image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop",
      metadata: { size: "32", material: "Denim", season: "Fall" },
    },
    {
      id: "4",
      name: "Red Floral Dress",
      category: "Dresses",
      color: "Red",
      image: "https://images.unsplash.com/photo-1553618929-d2229824c923?w=500&h=500&fit=crop",
      metadata: { size: "S", material: "Polyester", season: "Summer" },
    },
  ]);

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  const [selectedColor, setSelectedColor] = useState("All Colors");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = items.filter((item) => {
    const matchCategory =
      selectedCategory === "All Items" || item.category === selectedCategory;
    const matchColor =
      selectedColor === "All Colors" || item.color === selectedColor;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchCategory && matchColor && matchSearch;
  });

  const handleAddItem = () => {
    const newItem: ClothingItem = {
      id: Date.now().toString(),
      name: "New Item",
      category: "Tops",
      color: "Black",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=500&fit=crop",
      metadata: { size: "M", material: "Cotton" },
    };
    setItems([...items, newItem]);
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <MainLayout>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-20 flex flex-col justify-center items-start">
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Grid3x3 className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                My Wardrobe
              </h1>
            </div>
            <p className="text-foreground/60 text-lg max-w-2xl">
              Manage your clothing collection, organize by categories, and add
              detailed information to each item.
            </p>

            <Button
              onClick={handleAddItem}
              size="lg"
              className="w-full sm:w-auto group"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Item
            </Button>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-8 sm:py-10">
          <div className="bg-card border-2 border-dashed border-border rounded-xl p-8 sm:p-12 text-center hover:border-primary/50 transition-colors cursor-pointer group">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-lg mb-1">
                  Drop your images here
                </p>
                <p className="text-foreground/60 text-sm">
                  or click to select files (PNG, JPG up to 10MB)
                </p>
              </div>
              <p className="text-xs text-foreground/50 pt-2">
                Pro tip: Images will be automatically processed to remove backgrounds
              </p>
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
              placeholder="Search your items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10"
            />
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Category
            </label>
            <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:overflow-x-auto pb-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-muted hover:bg-muted-foreground/10 text-foreground/70"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Color Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Color
            </label>
            <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:overflow-x-auto pb-2">
              {COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                    selectedColor === color
                      ? "bg-secondary text-secondary-foreground shadow-md"
                      : "bg-muted hover:bg-muted-foreground/10 text-foreground/70"
                  )}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center justify-between pt-2">
            <p className="text-sm text-foreground/60">
              {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""}
            </p>
            <div className="flex gap-1 bg-muted p-1 rounded-lg">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-1.5 rounded transition-all",
                  viewMode === "grid"
                    ? "bg-card text-primary shadow-sm"
                    : "text-foreground/60 hover:text-foreground"
                )}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-1.5 rounded transition-all",
                  viewMode === "list"
                    ? "bg-card text-primary shadow-sm"
                    : "text-foreground/60 hover:text-foreground"
                )}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Items Grid/List */}
      <section className="py-8 sm:py-12">
        <div className="container max-w-6xl mx-auto px-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 sm:py-16">
              <Sparkles className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
              <p className="text-foreground/60 text-lg">
                No items found. Start by adding your first item!
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group bg-card rounded-lg border border-border overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-3 sm:p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-foreground/60">
                        {item.category}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        <Tag className="w-3 h-3" />
                        {item.color}
                      </span>
                    </div>

                    {item.metadata && (
                      <div className="text-xs text-foreground/60 space-y-1">
                        {item.metadata.size && (
                          <p>Size: {item.metadata.size}</p>
                        )}
                        {item.metadata.material && (
                          <p>Material: {item.metadata.material}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-card border border-border rounded-lg p-4 flex gap-4 hover:border-primary/50 hover:shadow-lg transition-all duration-300 items-start"
                >
                  {/* Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-2">
                    <div>
                      <h3 className="font-semibold text-base sm:text-lg">
                        {item.name}
                      </h3>
                      <p className="text-sm text-foreground/60">{item.category}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        <Tag className="w-3 h-3" />
                        {item.color}
                      </span>
                      {item.metadata?.size && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted text-foreground/70 text-xs rounded-full">
                          Size: {item.metadata.size}
                        </span>
                      )}
                    </div>

                    {item.metadata?.material && (
                      <p className="text-xs text-foreground/60">
                        Material: {item.metadata.material}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex-shrink-0">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeleteItem(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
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
