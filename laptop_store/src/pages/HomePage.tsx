import React, { useState, useMemo } from "react";
import { Search, User } from "lucide-react"; // Import thêm icon User
import { Link } from "react-router"; // Import Link để chuyển trang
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

//Đưa giá trị mặc định ra ngoài để dùng cho hàm Reset
const initialFilters: FilterOptions & { brand: string } = {
  priceRange: [0, 99999],
  ram: [],
  cpu: [],
  gpu: [],
  storageType: [],
  condition: [],
  category: "All",
  brand: "All",
};

export const HomePage: React.FC = () => {
  const { recentlyViewed } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("best-selling");

  const [filters, setFilters] = useState(initialFilters);

  //Hàm dọn dẹp bộ lọc khi bấm "Xóa bộ lọc"
  const handleClearAllFilters = () => {
    setFilters(initialFilters);
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("best-selling");
  };

  // Kiểm tra xem có bộ lọc nào đang được áp dụng hay không
  const hasActiveFilters =
      searchQuery !== "" ||
      selectedCategory !== "All" ||
      filters.brand !== "All" ||
      filters.priceRange[0] !== 0 ||
      filters.priceRange[1] !== 99999 ||
      filters.ram.length > 0 ||
      filters.cpu.length > 0 ||
      sortBy !== "best-selling";

  // Xử lý Lọc và Sắp xếp
  const filteredLaptops = useMemo(() => {
    if (!laptops || laptops.length === 0) return [];

    let result = [...laptops];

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

    if (selectedCategory !== "All") {
      result = result.filter((laptop) =>
          laptop.category.includes(selectedCategory),
      );
    }

    if (filters.brand !== "All") {
      result = result.filter((laptop) =>
          laptop.brand.toLowerCase() === filters.brand.toLowerCase()
      );
    }

    result = result.filter(
        (laptop) =>
            Number(laptop.price || 0) >= filters.priceRange[0] &&
            Number(laptop.price || 0) <= filters.priceRange[1],
    );

    if (filters.ram.length > 0) {
      result = result.filter((laptop) => filters.ram.includes(laptop.ram));
    }

    if (filters.cpu.length > 0) {
      result = result.filter((laptop) =>
          filters.cpu.some((cpu) =>
              laptop.cpu.includes(cpu.replace("Intel ", "i").replace("AMD ", "")),
          ),
      );
    }

    if (filters.gpu.length > 0) {
      result = result.filter((laptop) =>
          filters.gpu.some((gpu) => laptop.gpu.includes(gpu)),
      );
    }

    if (filters.storageType.length > 0) {
      result = result.filter((laptop) =>
          filters.storageType.includes(laptop.storageType),
      );
    }

    if (filters.condition.length > 0) {
      result = result.filter((laptop) =>
          filters.condition.includes(laptop.condition),
      );
    }

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
        break;
      case "price-high":
        result.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
        break;
      case "top-rated":
        result.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
        break;
      case "newest":
        break;
      case "best-selling":
        result.sort((a, b) => {
          if (a.isBestSeller && !b.isBestSeller) return -1;
          if (!a.isBestSeller && b.isBestSeller) return 1;
          return Number(b.reviewCount || 0) - Number(a.reviewCount || 0);
        });
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, filters, sortBy]);

  const recentlyViewedLaptops = getLaptopsByIds(recentlyViewed).slice(0, 6);
  const categories = ["All", "Gaming", "Office", "Student"];

  return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section - THÊM RELATIVE VÀO ĐÂY */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 relative">

          {/* NÚT CHUYỂN SANG TRANG PROFILE MỚI THÊM */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-8">
            <Link
                to="/profile"
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2.5 rounded-full backdrop-blur-sm transition-all font-medium border border-white/30 shadow-sm"
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Tài khoản của tôi</span>
            </Link>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mt-4">
              <h1 className="text-4xl md:text-5xl mb-4 font-bold">Premium Used Laptops</h1>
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
                    className="w-full pl-12 pr-4 py-6 text-lg rounded-lg bg-white text-gray-900 shadow-md"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-3 overflow-x-auto">
              {categories.map((category) => (
                  <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      onClick={() => setSelectedCategory(category)}
                      className={selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
                  >
                    {category}
                  </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <main className="w-full">

            {/* THANH CÔNG CỤ: LỌC & SẮP XẾP */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-gray-200">

              {/* Cụm Bộ Lọc Bên Trái */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center text-gray-700 font-semibold text-sm mr-2 min-w-max">
                  <svg className="w-4 h-4 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                  Bộ lọc:
                </div>

                <Select value={filters.brand} onValueChange={(val) => setFilters({ ...filters, brand: val })}>
                  <SelectTrigger className="w-[120px] bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Hãng" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50 shadow-lg">
                    <SelectItem value="All">Tất cả hãng</SelectItem>
                    <SelectItem value="Apple">Apple</SelectItem>
                    <SelectItem value="Dell">Dell</SelectItem>
                    <SelectItem value="HP">HP</SelectItem>
                    <SelectItem value="Asus">Asus</SelectItem>
                    <SelectItem value="Lenovo">Lenovo</SelectItem>
                  </SelectContent>
                </Select>

                {/* Lọc Giá  */}
                <Select
                    value={filters.priceRange[1] === 500 ? "under-500" : filters.priceRange[0] === 500 ? "500-1000" : filters.priceRange[0] === 1000 ? "over-1000" : "All"}
                    onValueChange={(val) => {
                      let range: [number, number] = [0, 99999]; // Mặc định từ $0 đến max
                      if (val === "under-500") range = [0, 500];
                      if (val === "500-1000") range = [500, 1000];
                      if (val === "over-1000") range = [1000, 99999];
                      setFilters({ ...filters, priceRange: range });
                    }}
                >
                  <SelectTrigger className="w-[140px] bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Mức giá" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50 shadow-lg">
                    <SelectItem value="All">Mọi mức giá</SelectItem>
                    <SelectItem value="under-500">Dưới $500</SelectItem>
                    <SelectItem value="500-1000">$500 - $1000</SelectItem>
                    <SelectItem value="over-1000">Trên $1000</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                    value={filters.ram.length > 0 ? filters.ram[0] : "All"}
                    onValueChange={(val) => setFilters({ ...filters, ram: val === "All" ? [] : [val] })}
                >
                  <SelectTrigger className="w-[110px] bg-gray-50 border-gray-200">
                    <SelectValue placeholder="RAM" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50 shadow-lg">
                    <SelectItem value="All">Mọi RAM</SelectItem>
                    <SelectItem value="8GB">8 GB</SelectItem>
                    <SelectItem value="16GB">16 GB</SelectItem>
                    <SelectItem value="32GB">32 GB</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                    value={filters.cpu.length > 0 ? filters.cpu[0] : "All"}
                    onValueChange={(val) => setFilters({ ...filters, cpu: val === "All" ? [] : [val] })}
                >
                  <SelectTrigger className="w-[110px] bg-gray-50 border-gray-200">
                    <SelectValue placeholder="CPU" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50 shadow-lg">
                    <SelectItem value="All">Mọi CPU</SelectItem>
                    <SelectItem value="i5">Core i5</SelectItem>
                    <SelectItem value="i7">Core i7</SelectItem>
                    <SelectItem value="m1">Apple M1</SelectItem>
                    <SelectItem value="ryzen">Ryzen</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Nút Sắp Xếp Bên Phải */}
              <div className="flex items-center gap-2 sm:ml-auto w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100 mt-2 sm:mt-0">
              <span className="text-sm font-medium text-gray-600 min-w-max hidden md:block">
                Sắp xếp:
              </span>
                <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
                  <SelectTrigger className="w-full sm:w-[180px] border-blue-200 focus:ring-blue-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50 shadow-lg">
                    <SelectItem value="best-selling">🔥 Bán chạy nhất</SelectItem>
                    <SelectItem value="price-low">📉 Giá thấp đến cao</SelectItem>
                    <SelectItem value="price-high">📈 Giá cao đến thấp</SelectItem>
                    <SelectItem value="newest">✨ Mới nhất</SelectItem>
                    <SelectItem value="top-rated">⭐ Đánh giá cao</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-500 text-sm font-medium">
                Tìm thấy <span className="font-bold text-gray-900">{filteredLaptops.length}</span> sản phẩm phù hợp
              </p>

              {hasActiveFilters && (
                  <Button
                      variant="ghost"
                      onClick={handleClearAllFilters}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50 h-8 px-3 flex items-center transition-colors"
                  >
                    <svg className="w-4 h-4 mr-1.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Xóa tất cả lọc
                  </Button>
              )}
            </div>

            {/* Product Grid (Đã nâng lên 4 cột) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {filteredLaptops.map((laptop) => (
                  <ProductCard key={laptop.id} laptop={laptop} />
              ))}
            </div>

            {/* Empty State (Sử dụng hàm Reset mới) */}
            {filteredLaptops.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                  <p className="text-gray-500 text-lg">
                    Không tìm thấy sản phẩm nào phù hợp với yêu cầu của bạn.
                  </p>
                </div>
            )}

            {/* Recently Viewed */}
            {recentlyViewedLaptops.length > 0 && (
                <section className="mt-16">
                  <h2 className="text-2xl text-gray-900 mb-6 font-bold">Sản phẩm vừa xem</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {recentlyViewedLaptops.slice(0, 4).map((laptop) => (
                        <ProductCard key={laptop.id} laptop={laptop} />
                    ))}
                  </div>
                </section>
            )}

            {/* Recommendations */}
            <section className="mt-16">
              <h2 className="text-2xl text-gray-900 mb-6 font-bold">Gợi ý cho bạn</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {laptops
                    .filter((l) => l.isBestSeller)
                    .slice(0, 4)
                    .map((laptop) => (
                        <ProductCard key={laptop.id} laptop={laptop} />
                    ))}
              </div>
            </section>

            {/* Featured Hot Deals */}
            <section className="mt-16">
              <h2 className="text-2xl text-gray-900 mb-6 font-bold">🔥 Hot Deals</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {laptops
                    .filter((l) => l.isHot)
                    .slice(0, 4)
                    .map((laptop) => (
                        <ProductCard key={laptop.id} laptop={laptop} />
                    ))}
              </div>
            </section>

          </main>
        </div>
      </div>
  );
};