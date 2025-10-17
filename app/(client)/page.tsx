import FeaturedCategory from "@/components/FeaturedCategory";
import LatestBlog from "@/components/LatestBlog";
import HomeBanner from "@/components/new/HomeBanner";
import ProductGrid from "@/components/ProductGrid";
import ShopByBrands from "@/components/ShopByBrands";

export default function Home() {
  return (
    <div>
      <HomeBanner />
      <FeaturedCategory />
      <div className="bg-productBg py-10">
        <ProductGrid />
        <ShopByBrands />
        <LatestBlog />
      </div>
    </div>
  );
}
