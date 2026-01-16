import { Link } from "react-router-dom";
import MainLayout from "@/components/MainLayout";
import {
  Upload,
  Sparkles,
  Tag,
  Wand2,
  Heart,
  Filter,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Index() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 animate-float" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10 animate-bounce-slow" />
        <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-accent/5 rounded-full blur-3xl -z-10 opacity-30"></div>

        <div className="container max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center space-y-6 sm:space-y-8">
            <div className="inline-block animate-slideInDown">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium hover-glow">
                <Sparkles className="w-4 h-4 animate-pulse" />
                Your Fashion Companion
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight animate-slideInUp">
              <span className="block text-foreground mb-2">Find Your</span>
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Perfect Fit
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-lg sm:text-xl text-foreground/70 leading-relaxed animate-slideInUp opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
              Upload your clothes, organize by category, and get smart outfit
              recommendations. Your personal AI stylist is here to help you look
              your best every day.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-slideInUp opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
              <Link to="/closet">
                <Button size="lg" className="w-full sm:w-auto group bg-gradient-to-r from-primary to-secondary hover:shadow-lg">
                  Start Organizing
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/outfits">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto group"
                >
                  Explore Outfits
                  <Sparkles className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-muted/30 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-10 right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-secondary/5 rounded-full blur-3xl opacity-50"></div>

        <div className="container max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12 sm:mb-16 animate-slideInDown">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Powerful Features
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg animate-fadeIn">
              Everything you need to manage and showcase your wardrobe
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 stagger-fade">
            {/* Feature Card 1 */}
            <div className="group relative hover-lift">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl">Upload & Organize</h3>
                <p className="text-foreground/60 text-sm sm:text-base">
                  Add your clothes with beautiful photos. Automatically categorize by
                  type, color, and style. Create and manage your digital wardrobe.
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="group relative hover-lift">
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 hover:border-secondary/30 transition-colors">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center group-hover:animate-bounce-slow transition-all">
                  <Wand2 className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl">Smart Processing</h3>
                <p className="text-foreground/60 text-sm sm:text-base">
                  Remove backgrounds automatically. Extract features and metadata for
                  each item. Get detailed analysis of your wardrobe.
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="group relative hover-lift">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 hover:border-accent/30 transition-colors">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:animate-bounce-slow transition-all">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl">AI Recommendations</h3>
                <p className="text-foreground/60 text-sm sm:text-base">
                  Get personalized outfit suggestions based on your items. Filter by
                  occasion, color, or style. Create your perfect look.
                </p>
              </div>
            </div>

            {/* Feature Card 4 */}
            <div className="group relative hover-lift">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:animate-bounce-slow transition-all">
                  <Tag className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl">Smart Categories</h3>
                <p className="text-foreground/60 text-sm sm:text-base">
                  Organize by clothing type, occasion, color, or season. Customize
                  categories to match your style.
                </p>
              </div>
            </div>

            {/* Feature Card 5 */}
            <div className="group relative hover-lift">
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 hover:border-secondary/30 transition-colors">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Filter className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl">Advanced Filters</h3>
                <p className="text-foreground/60 text-sm sm:text-base">
                  Filter outfits by color, occasion, weather, or mood. Get smart
                  recommendations tailored to your needs.
                </p>
              </div>
            </div>

            {/* Feature Card 6 */}
            <div className="group relative hover-lift">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 hover:border-accent/30 transition-colors">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:animate-bounce-slow transition-all">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl">Save Favorites</h3>
                <p className="text-foreground/60 text-sm sm:text-base">
                  Create and save your favorite outfits. Share your style with others.
                  Access your collection anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closet Setup Section */}
      <section className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
        {/* Background element */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl opacity-50"></div>

        <div className="container max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6 animate-slideInLeft">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Set Up Your Closet
              </h2>
              <p className="text-foreground/70 text-base sm:text-lg leading-relaxed animate-fadeIn">
                Start by uploading photos of your clothes and accessories. Our
                intelligent system will process your images and organize them
                automatically. Add metadata like color, size, and occasion to create
                a comprehensive digital wardrobe.
              </p>

              <ul className="space-y-3 sm:space-y-4">
                {[
                  "Upload and view your clothing collection",
                  "Automatically categorize items by type and color",
                  "Remove backgrounds and clean up images",
                  "Add detailed metadata and descriptions",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>

              <Link to="/closet">
                <Button size="lg" className="group">
                  Open Closet
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="relative h-64 sm:h-80 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Upload className="w-16 h-16 text-primary/30 mx-auto" />
                  <p className="text-foreground/40 font-medium">
                    Drag & drop images to get started
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outfit Recommendation Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-muted/30">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative h-64 sm:h-80 md:h-96 order-2 md:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Sparkles className="w-16 h-16 text-secondary/30 mx-auto" />
                  <p className="text-foreground/40 font-medium">
                    Smart outfit suggestions
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Get Smart Recommendations
              </h2>
              <p className="text-foreground/70 text-base sm:text-lg leading-relaxed">
                Our AI analyzes your wardrobe to suggest perfect outfit combinations.
                Get recommendations based on occasion, weather, color preferences, or
                your own custom queries. Mix and match pieces from your closet to
                create endless style possibilities.
              </p>

              <ul className="space-y-3 sm:space-y-4">
                {[
                  "Smart AI outfit recommendations",
                  "Filter by occasion, color, or style",
                  "Get suggestions based on your queries",
                  "Save favorite outfits for later",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-secondary" />
                    </div>
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>

              <Link to="/outfits">
                <Button size="lg" variant="outline" className="group">
                  Explore Outfits
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 md:py-24">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="text-center space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Ready to Transform Your Style?
            </h2>
            <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto">
              Start building your digital closet today and unlock endless outfit
              possibilities with AI-powered recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/closet">
                <Button size="lg" className="w-full sm:w-auto">
                  Create Your Closet
                </Button>
              </Link>
              <Link to="/outfits">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  View Recommendations
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
