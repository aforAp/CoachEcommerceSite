import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from '../ui/button.js';
import Footer from "../pages/Footer.js";
import SuperFooter from "../pages/SuperFooter.js";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  loadProductsByAudience,
  type Product,
  type ProductAudiencePager,
} from "./ProductAudience.js";

const PRODUCTS_PER_PAGE = 48;

const Datas = [
    {
        title: "Category",
        list: ["Bags", "Wallets", "Accessories", "Shoes", "Clothing"]
    },
    {
        title: "bag Categories",
        list: ["Shoulder Bags", "Totes", "Crossbody Bags", "Satchels", "Clutches"]
    },
    {
        title: "color",
        list: ["Black", "Brown", "Beige", "Red", "Blue"]
    },
    {
        title: "bag size",
        list: ["Small", "Medium", "Large"]
    },
    {
        title: "price",
        list: ["$0 - $100", "$100 - $200", "$200 - $300", "$300 - $400", "$400+"]
    },
    {
        title: "size",
        list: ["XS", "S", "M", "L", "XL"]
    },
    {
        title: "collection",
        list: ["Spring 2024", "Summer 2024", "Fall 2024", "Winter 2024"]
    }
];

const SortByData = "Featured";

const WomenProducts = () => {
  const [activePopover, setActivePopover] = useState<number | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const pagerRef = useRef<ProductAudiencePager | null>(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;
    let pager: ProductAudiencePager | null = null;

    async function loadFirstPage() {
      try {
        pager = await loadProductsByAudience(controller.signal);
        if (!isMounted) {
          pager.cancel();
          return;
        }

        pagerRef.current = pager;
        const firstPage = await pager.readNextPage("women", PRODUCTS_PER_PAGE);
        if (isMounted) {
          setProducts(firstPage);
          setHasMore(firstPage.length === PRODUCTS_PER_PAGE);
        }
      } catch (error) {
        if (isMounted) {
          setLoadError(error instanceof Error ? error.message : "Unable to load products.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadFirstPage();

    return () => {
      isMounted = false;
      controller.abort();
      pager?.cancel();
      pagerRef.current = null;
    };
  }, []);

  const loadNextPage = useCallback(async () => {
    const pager = pagerRef.current;
    if (!pager || !hasMore || loadingRef.current || loadError) {
      return;
    }

    loadingRef.current = true;
    setIsLoading(true);
    try {
      const nextPage = await pager.readNextPage("women", PRODUCTS_PER_PAGE);
      setProducts((currentProducts) => [...currentProducts, ...nextPage]);
      setHasMore(nextPage.length === PRODUCTS_PER_PAGE);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Unable to load more products.");
      setHasMore(false);
    } finally {
      loadingRef.current = false;
      setIsLoading(false);
    }
  }, [hasMore, loadError]);

  const renderProductCard = (product: Product) => (
    <div key={product.id} className="border border-gray-200 rounded-lg p-4">
      {product.variants?.[0]?.images?.[0] && (
        <img
          src={product.variants[0].images[0]}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-48 object-cover rounded-lg"
        />
      )}
      <h3 className="text-lg font-bold mt-2">{product.name}</h3>
      <p className="text-xl font-bold text-green-600">
        ₹{product.price.toLocaleString("en-IN")}
      </p>
    </div>
  );

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || isLoading || loadError) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void loadNextPage();
        }
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, isLoading, loadError, loadNextPage]);

  return (
    <div>
    <div className='flex items-center gap-5'>
      <h1 className="font-helvetica-63 text-3xl">Styles for Women</h1>
      <p className="font-helvetica-19 mt-2 tracking-widest uppercase">
        Showing {products.length} {products.length === 1 ? "item" : "items"}
      </p>
      </div>
          <div className='mt-10' />
          <div className="flex items-center gap-3 font-helvetica-43 min-w-0 w-full">
      <ScrollArea className="font-helvetica-35 text-black flex-1 min-w-0 w-full">
        <div className="flex w-max flex-nowrap gap-2 pb-3">
          {Datas.map((data, index) => (
            <Popover
              key={index}
              open={activePopover === index}
              onOpenChange={(open) => {
                setActivePopover(open ? index : null);
              }}
            >
              <PopoverTrigger
                render={
                  <Button
                    variant="outline"
                    className="w-fit shrink-0 whitespace-nowrap gap-2 font-helvetica-53 text-black/75 rounded-3xl py-5 capitalize"
                  >
                    {data.title}
                    {activePopover === index ? <ChevronUp /> : <ChevronDown />}
                  </Button>
                }
              />
              <PopoverContent align="center" className="w-[200px] h-[200px] overflow-y-auto">
                <PopoverHeader>
                  <PopoverDescription className="flex">
                    <button
                      className="absolute ml-40 mb-2 -mt-3 py-2 text-[40px]"
                      onClick={() => setActivePopover(null)}
                    >
                      <X size={23} className="text-black/60 -mt-1 ml-0.5" />
                    </button>
                    <RadioGroup className="flex flex-col gap-2">
                      {data.list.map((item, itemIndex) => (
                        <div
                          className="flex items-center gap-2 active:border-2 active:border-black px-5 rounded-3xl"
                          key={itemIndex}
                        >
                          <RadioGroupItem value={item} />
                          <p className="text-sm text-gray-500 my-3">{item}</p>
                        </div>
                      ))}
                    </RadioGroup>
                  </PopoverDescription>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="h-2" />
      </ScrollArea>

      <div className="ml-auto shrink-0 flex items-center gap-1 font-helvetica-35 text-black">
        <span className="whitespace-nowrap font-helvetica-35 text-[12px]">
          Sort by
        </span>
        <Popover
          open={activePopover === 7}
          onOpenChange={(open) => {
            setActivePopover(open ? 7 : null);
          }}
        >
          <PopoverTrigger
            render={
              <Button
                variant="ghost"
                className="whitespace-nowrap font-helvetica-53 text-black/75 bg-white hover:bg-white py-2 capitalize"
              >
                {SortByData}
                {activePopover === 7 ? <ChevronUp /> : <ChevronDown />}
              </Button>
            }
          />
          <PopoverContent align="end">
            <PopoverHeader>
              <PopoverTitle>Sort by</PopoverTitle>
              <PopoverDescription>
                Set the sorting criteria for the products.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </div>
        </div>
        {products.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-5">
            {products.slice(0, PRODUCTS_PER_PAGE).map(renderProductCard)}
          </div>
        )}
        {products.length === 0 && !isLoading && !loadError && (
          <p className="text-center text-gray-500 mt-10">No products available.</p>
        )}
        {(products.length >= PRODUCTS_PER_PAGE || !isLoading) && (
          <>
            <Footer />
            <SuperFooter />
          </>
        )}
        {products.length > PRODUCTS_PER_PAGE && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-5">
            {products.slice(PRODUCTS_PER_PAGE).map(renderProductCard)}
          </div>
        )}
        <div ref={sentinelRef} className="py-8 text-center" role="status" aria-live="polite">
          {isLoading && <p className="text-gray-500">Loading products...</p>}
          {loadError && <p className="text-red-600">Could not load products: {loadError}</p>}
          {!isLoading && !hasMore && !loadError && products.length > 0 && (
            <p className="text-gray-500">You've reached the end of the collection.</p>
          )}
        </div>
        </div>
  )
}

export default WomenProducts;
