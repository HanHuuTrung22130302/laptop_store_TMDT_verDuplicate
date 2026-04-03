import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import type { FilterOptions, SortOption } from "../types";
import { laptops, getLaptopsByIds } from "../data/laptops.ts";
import { useStore } from "../context/StoreContext";

export const HomePage: React.FC = () => {
  const { recentlyViewed } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<string>("All");
  const [sortBy, setSortBy] =
    useState<SortOption>("best-selling");
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 3000],
    ram: [],
    cpu: [],
    gpu: [],
    storageType: [],
    condition: [],
    category: "All",
  });

  // Filter and sort laptops
  const filteredLaptops = useMemo(() => {
    let result = [...laptops];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (laptop) =>
          laptop.name.toLowerCase().includes(query) ||
          laptop.brand.toLowerCase().includes(query) ||
          laptop.cpu.toLowerCase().includes(query) ||
          laptop.gpu.toLowerCase().includes(query),
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((laptop) =>
        laptop.category.includes(selectedCategory),
      );
    }

    // Price range
    result = result.filter(
      (laptop) =>
        laptop.price >= filters.priceRange[0] &&
        laptop.price <= filters.priceRange[1],
    );

    // RAM filter
    if (filters.ram.length > 0) {
      result = result.filter((laptop) =>
        filters.ram.includes(laptop.ram),
      );
    }

    // CPU filter
    if (filters.cpu.length > 0) {
      result = result.filter((laptop) =>
        filters.cpu.some((cpu) =>
          laptop.cpu.includes(
            cpu.replace("Intel ", "i").replace("AMD ", ""),
          ),
        ),
      );
    }

    // GPU filter
    if (filters.gpu.length > 0) {
      result = result.filter((laptop) =>
        filters.gpu.some((gpu) => laptop.gpu.includes(gpu)),
      );
    }

    // Storage type filter
    if (filters.storageType.length > 0) {
      result = result.filter((laptop) =>
        filters.storageType.includes(laptop.storageType),
      );
    }

    // Condition filter
    if (filters.condition.length > 0) {
      result = result.filter((laptop) =>
        filters.condition.includes(laptop.condition),
      );
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "top-rated":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        // Keep original order (newest first)
        break;
      case "best-selling":
        result.sort((a, b) => {
          if (a.isBestSeller && !b.isBestSeller) return -1;
          if (!a.isBestSeller && b.isBestSeller) return 1;
          return b.reviewCount - a.reviewCount;
        });
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, filters, sortBy]);

  const recentlyViewedLaptops = getLaptopsByIds(
    recentlyViewed,
  ).slice(0, 6);

  const categories = [
    "All",
    "Gaming",
    "Office",
    "Student",
    "Budget",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl mb-4">
              Premium Used Laptops
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Chất lượng laptop tốt nhất với giá cả tốt nhất 
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search by name, CPU, GPU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-6 text-lg rounded-lg bg-white text-gray-900"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category}
                variant={
                  selectedCategory === category
                    ? "default"
                    : "outline"
                }
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-blue-600 hover:bg-blue-700"
                    : ""
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
          
          </aside>

          {/* Products Section */}
          <main className="flex-1">
            {/* Sorting */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                {filteredLaptops.length} products found
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  Sort by:
                </span>
                <Select
                  value={sortBy}
                  onValueChange={(value: SortOption) =>
                    setSortBy(value as SortOption)
                  }
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="best-selling">
                      Best Selling
                    </SelectItem>
                    <SelectItem value="price-low">
                      Price: Low to High
                    </SelectItem>
                    <SelectItem value="price-high">
                      Price: High to Low
                    </SelectItem>
                    <SelectItem value="newest">
                      Newest
                    </SelectItem>
                    <SelectItem value="top-rated">
                      Top Rated
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
              {filteredLaptops.map((laptop) => (
                <ProductCard key={laptop.id} laptop={laptop} />
              ))}
            </div>

            {filteredLaptops.length === 0 && (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg">
                  No products found matching your criteria.
                </p>
              </div>
            )}

            {/* Recently Viewed */}
            {recentlyViewedLaptops.length > 0 && (
              <section className="mt-12">
                <h2 className="text-2xl text-gray-900 mb-6">
                  Recently Viewed
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {recentlyViewedLaptops.map((laptop) => (
                    <ProductCard
                      key={laptop.id}
                      laptop={laptop}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Recommendations */}
            <section className="mt-12">
              <h2 className="text-2xl text-gray-900 mb-6">
                Recommended for You
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {laptops
                  .filter((l) => l.isBestSeller)
                  .slice(0, 3)
                  .map((laptop) => (
                    <ProductCard
                      key={laptop.id}
                      laptop={laptop}
                    />
                  ))}
              </div>
            </section>

            {/* Featured Hot Deals - NEW SECTION */}
            <section className="mt-12">
              <h2 className="text-2xl text-gray-900 mb-6">
                🔥 Hot Deals
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {laptops
                  .filter((l) => l.isHot)
                  .slice(0, 3)
                  .map((laptop) => (
                    <ProductCard
                      key={laptop.id}
                      laptop={laptop}
                    />
                  ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};