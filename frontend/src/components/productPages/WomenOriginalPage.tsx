import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { dummyData } from "./dummyData.ts";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from '../ui/button.js';
import Footer from "../pages/Footer.js";
import SuperFooter from "../pages/SuperFooter.js";
import { useAppContext } from "../context/Context.tsx";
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

const items = [
  { label: "Featured", value: "featured" },
  { label: "High To Low", value: "high-to-low" },
  { label: "Low To High", value: "low-to-high" },
]

const WomenOriginalPage = () => {
  const [selectedPaletteIndexes, setSelectedPaletteIndexes] = useState<Record<string, number>>({});
  const [activeIndexes, setActiveIndexes] = useState<Record<string, number>>({});
const [activePopover, setActivePopover] = useState<number | null>(null);
const [featured, setFeatured] = useState<string>("Featured");
  const { filterList, setIsFilterList } = useAppContext();
  const moveGallery = (productId: string, imageCount: number, direction: number) => {
    setActiveIndexes((currentIndexes) => {
      const currentIndex = currentIndexes[productId] ?? 0;
      return {
        ...currentIndexes,
        [productId]: (currentIndex + direction + imageCount) % imageCount,
      };
    });
    
  };

  return (
    <div className="flex flex-col px-3 py-6">
      <div className='flex items-center gap-5'>
            <h1 className="font-helvetica-63 lg:text-3xl text-2xl">Styles for Women</h1>
            <p className="font-helvetica-19 ml-15 md:ml-5 mt-2 tracking-widest uppercase">
              {dummyData.length} {dummyData.length === 1 ? "item" : "items"}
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
                        <div className="flex flex-col gap-2">
                          <button
                            type="button"
                            aria-label={`Close ${data.title} filters`}
                            className="absolute right-3 top-2 p-2"
                            onClick={() => setActivePopover(null)}
                          >
                            <X size={23} className="text-black/60" />
                          </button>
                          {data.list.map((item) => (
                            <label
                              className="flex cursor-pointer items-center gap-2 rounded-3xl px-5 py-2"
                              key={item}
                            >
                              <input
                                type="checkbox"
                                checked={filterList.includes(item)}
                                onChange={(event) => {
                                  const isChecked = event.currentTarget.checked;
                                  setIsFilterList((currentFilters) => {
                                    if (isChecked) {
                                      return currentFilters.includes(item)
                                        ? currentFilters
                                        : [...currentFilters, item];
                                    }
                                    return currentFilters.filter((filter) => filter !== item);
                                  });
                                }}
                                className="h-4 w-4 accent-black"
                              />
                              <span className="text-sm text-gray-500">{item}</span>
                            </label>
                          ))}
                        </div>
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
              <Select items={items}>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      {items.map((item) => (
        <SelectItem key={item.value} value={item.value}>
          {item.label}
        </SelectItem>
      ))}
    </SelectGroup>
  </SelectContent>
</Select>
            </div>
              </div>
         <div className="shrink-0 mt-5 mb-5 items-left gap-1 font-helvetica-35 text-black">
              {filterList.length > 0 && (
                <div className="flex flex-wrap justify-start gap-2">
                  {filterList.map((filter, index) => (
                    <div key={index} className="bg-gray-200 group text-gray-800 px-3 py-1 rounded-full text-sm" onClick={() => {
                      setIsFilterList((currentFilters) => currentFilters.filter((f) => f !== filter));
                    }}>
                      {filter}
                      <X size={12} className="inline text-gray-200 ml-1 cursor-pointer group-hover:text-black" />
                    </div>
                  ))}
                </div>
              )}
            </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
        {dummyData.map((product) => {
          const selectedPaletteIndex = selectedPaletteIndexes[product.id] ?? 0;
          const selectedPalette = product.colorPalettes[selectedPaletteIndex];
          const images = selectedPalette?.images ?? [];
          const activeIndex = activeIndexes[product.id] ?? 0;
          const activeImage = images[activeIndex];

          return (
            <article key={product.id} className="min-w-0">
              <div className="group relative aspect-[3/4] overflow-hidden bg-neutral-100">
                {activeImage && (
                  <img
                    src={activeImage}
                    alt={`${product.name} in ${selectedPalette?.name ?? "selected color"}, image ${activeIndex + 1}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={`Previous ${selectedPalette?.name ?? "selected color"} image for ${product.name}`}
                      onClick={() => moveGallery(product.id, images.length, -1)}
                      className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-black opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
                    >
                      <ChevronLeft aria-hidden="true" size={20} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Next ${selectedPalette?.name ?? "selected color"} image for ${product.name}`}
                      onClick={() => moveGallery(product.id, images.length, 1)}
                      className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-black opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
                    >
                      <ChevronRight aria-hidden="true" size={20} />
                    </button>
                    <div className="absolute bottom-0 left-0 z-10 h-1 w-full bg-black/15">
                      <span
                        className="block h-full bg-black transition-transform"
                        style={{
                          width: `${100 / images.length}%`,
                          transform: `translateX(${activeIndex * 100}%)`,
                        }}
                      />
                    </div>
                  </>
                )}
                <button
                  type="button"
                  className="absolute bottom-3 left-3 right-3 flex h-10 items-center justify-center gap-2 bg-white text-sm text-black transition-colors hover:bg-neutral-200 opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
                >
                  Add To Bag
                  <Plus aria-hidden="true" size={16} />
                </button>
              </div>

              <div className="pt-3">
                <h2 className="text-sm font-medium text-black">{product.name}</h2>
                <div className="mt-2 flex items-center gap-2">
                  {product.colorPalettes.map((palette, paletteIndex) => (
                    <button
                      key={palette.name}
                      type="button"
                      aria-label={`Show ${palette.name} images for ${product.name}`}
                      aria-pressed={paletteIndex === selectedPaletteIndex}
                      title={palette.name}
                      onClick={() => {
                        setSelectedPaletteIndexes((current) => ({
                          ...current,
                          [product.id]: paletteIndex,
                        }));
                        setActiveIndexes((current) => ({ ...current, [product.id]: 0 }));
                      }}
                      className={`h-5 w-5 rounded-full border shadow-sm ${
                        paletteIndex === selectedPaletteIndex
                          ? "border-black ring-1 ring-black ring-offset-2"
                          : "border-black/20"
                      }`}
                      style={{ backgroundColor: palette.hex }}
                    />
                  ))}
                 
                </div>
                <p className="mt-2 text-sm text-black">${product.price.toFixed(2)}</p>
              </div>
            </article>
          );
        })}
      </div>
      <Footer />
      <SuperFooter />
    </div>
  );
};

export default WomenOriginalPage;
