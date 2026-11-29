
import { useRef, useState, type TouchEvent } from "react"
import { Link } from "react-router-dom"
import { useAppContext } from "../context/Context";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogPortal,
} from "@/components/ui/dialog"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  X,
} from "lucide-react";
import { Card, CardContent, CardFooter } from "../ui/card";
import { cn } from "@/utils/clsx";
import {type DialogBackdrop } from "@base-ui/react";
const galleryDescription =
  "A look shared by the Coach community, with a personal take on everyday style. Explore the details, discover how this piece fits into the look, and find inspiration for carrying it your own way."

const carouselData = [
  {
    id: 1,
    type: "image",
    src: "https://images.unsplash.com/photo-1605733513597-a8f8341084e6",
    text: "@panna virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Leather Shoulder Bag",
  },
  {
    id: 2,
    type: "image",
    src: "https://images.unsplash.com/photo-1559563458-527698bf5295",
    text: "@konna virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Quilted Chain Bag",
  },
  {
    id: 3,
    type: "video",
    src: "https://content.pexels.com/aigc-bundle/videos/35bee9ee-f41f-4274-a0a2-0eacb919852e.mp4",
    text: "@loosu virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Everyday Tote Bag",
  },
  {
    id: 4,
    type: "image",
    src: "https://images.unsplash.com/photo-1696192505937-08400f91e631",
    text: "@pommiki virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Mini Crossbody Bag",
  },
  {
    id: 5,
    type: "video",
    src: "https://content.pexels.com/aigc-bundle/videos/35bee9ee-f41f-4274-a0a2-0eacb919852e.mp4",
    text: "@pammiki virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1696192505937-08400f91e631?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Signature Zip Purse",
  },
  {
    id: 6,
    type: "image",
    src: "https://images.unsplash.com/photo-1570431118100-c24a54fdeab0",
    text: "@konginni virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1570431118100-c24a54fdeab0?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Leather Coin Purse",
  },
  {
    id: 7,
    type: "image",
    src: "https://images.unsplash.com/photo-1575908539614-ff89490f4a78",
    text: "@Ammu ummu virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1696192505937-08400f91e631?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Small Foldover Purse",
  },
  {
    id: 8,
    type: "video",
    src: "https://static.pxlecdn.com/photos/792206296/original/767f942f54bd5c6d55f4.mp4",
    text: "@Ammu ummu virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1575908539614-ff89490f4a78?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Leather Tag Keychain",
  },
  {
    id: 9,
    type: "image",
    src: "https://images.unsplash.com/photo-1762587596660-738308fe432e",
    text: "@Ammu ummu virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1762587596660-738308fe432e?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Heart Charm Keychain",
  },
  {
    id: 10,
    type: "image",
    src: "https://images.unsplash.com/photo-1575908539614-ff89490f4a78",
    text: "@Ammu ummu virru",
    description: galleryDescription,
    productImage: "https://images.unsplash.com/photo-1575908539614-ff89490f4a78?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    productName: "Gold Ring Keychain",
  },
]
const LookGoodToGether = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false)
  const [activeDialogIndex, setActiveDialogIndex] = useState(0)
  const {width} = useAppContext();
  const dialogTouchStart = useRef<{ x: number; y: number } | null>(null)
  const closeDialog = () => {
    setIsDialogOpen(false)
    setIsDescriptionExpanded(false)
  }

  const moveDialogCarousel = (direction: -1 | 1) => {
    setIsDescriptionExpanded(false)
    setActiveDialogIndex((index) =>
      (index + direction + carouselData.length) % carouselData.length
    )
  }

  const handleDialogTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches.item(0)
    if (touch) {
      dialogTouchStart.current = { x: touch.clientX, y: touch.clientY }
    }
  }

  const handleDialogTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = dialogTouchStart.current
    const touch = event.changedTouches.item(0)
    dialogTouchStart.current = null

    if (!start || !touch) return

    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return

    moveDialogCarousel(deltaX < 0 ? 1 : -1)
  }

  return (
    <section className="flex w-full flex-col items-center px-4 py-6">
      <h1 className="mt-2 text-center text-2xl font-helvetica-73">
        We look good together.
      </h1>
      <h2 className="mt-2 text-center font-helvetica-53">
        Keep carrying (and tagging) @coach #CoachNY
      </h2>
      <div className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-2">
        <Link
          className="font-helvetica-53 text-sm underline underline-offset-5"
          to="/shop/women/handbags/view-all"
        >
          Shop All Bags
        </Link>
        <Link
          className="font-helvetica-53 text-sm underline underline-offset-5"
          to="/social-gallery"
        >
          Social Gallery
        </Link>
      </div>

      <Carousel className="relative mt-6 w-full max-w-6xl">
        <CarouselContent className="-ml-2">
          {carouselData.map((item, itemIndex) => (
            <CarouselItem
              key={item.id}
              className="basis-[82%] pl-2 sm:basis-1/2 lg:basis-1/4"
            >
              <Card className="h-full rounded-none border-0 p-0 shadow-none ring-0">
                <CardContent className="p-0">
                  <button
                    type="button"
                    aria-label={`Open ${item.type} by ${item.text}`}
                    className="block aspect-square w-full overflow-hidden bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700"
                    onClick={() => {
                      setIsDescriptionExpanded(false)
                      setActiveDialogIndex(itemIndex)
                      setIsDialogOpen(true)
                    }}
                  >
                    {item.type === "image" ? (
                      <img
                        className="h-full w-full object-cover"
                        src={item.src}
                        alt={`Social gallery post by ${item.text}`}
                      />
                    ) : (
                      <video
                        className="h-full w-full object-cover"
                        src={item.src}
                        muted
                        autoPlay
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={`Social gallery video by ${item.text}`}
                      />
                    )}
                  </button>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        {width && <CarouselPrevious  />}
       {width && <CarouselNext />}
      </Carousel>

      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          if (!open) closeDialog()
        }}
      >
        {isDialogOpen && (
          <DialogContent
            scrollable
            className="!h-auto !max-h-none !w-[calc(100%-2rem)] !max-w-md !rounded-xl p-3 sm:!w-[calc(100%-2rem)] sm:!max-w-3xl sm:!rounded-lg sm:p-6"
          >

            <div
              className="touch-pan-y overflow-x-hidden"
              onTouchStart={handleDialogTouchStart}
              onTouchEnd={handleDialogTouchEnd}
              onTouchCancel={() => {
                dialogTouchStart.current = null
              }}
            >
              <div
                className="flex w-full transition-transform duration-300 ease-out"
                style={{
                  transform: `translateX(-${activeDialogIndex * 100}%)`,
                }}
              >
                {carouselData.map((item, index) => (
                  <Card
                    key={item.id}
                    aria-hidden={index !== activeDialogIndex}
                    inert={index !== activeDialogIndex}
                    className="flex w-full shrink-0 flex-col rounded-lg border-0 shadow-none ring-0 md:flex-row"
                  >
                    <CardContent className="w-full gap-3 md:w-2/3">
                     <div className="flex flex-col">
                       <div className="h-full shrink-0 overflow-hidden rounded-lg">
                        {item.type === "image" ? (
                          <img
                            className={cn("w-full rounded-2xl", isDescriptionExpanded ? "h-[340px]" : "h-[345px]")}
                            src={item.src}
                            alt={`Social gallery post by ${item.text}`}
                          />
                        ) : (
                          <video
                             className={cn("w-full rounded-2xl", isDescriptionExpanded ? "h-[350px]" : "h-[348px]")}
                            src={item.src}
                            controls={index === activeDialogIndex}
                            autoPlay={index === activeDialogIndex}
                            muted
                            playsInline
                          />
                        )}
                      </div>

                      <div className="mt-2">
                        <p className="font-medium">{item.text}</p>
                        <p className="text-sm leading-relaxed">
                          {isDescriptionExpanded || item.description.length <= 110
                            ? item.description
                            : `${item.description.slice(0, 110).trimEnd()}...`}
                        </p>
                        {item.description.length > 110 && (
                          <button
                            type="button"
                            aria-expanded={isDescriptionExpanded}
                            className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
                            onClick={() =>
                              setIsDescriptionExpanded((expanded) => !expanded)
                            }
                          >
                            {isDescriptionExpanded ? (
                              <>
                                Read less
                                <ChevronUp aria-hidden="true" className="size-4" />
                              </>
                            ) : (
                              <>
                                Read more
                                <ChevronDown aria-hidden="true" className="size-4" />
                              </>
                            )}
                          </button>
                        )}
                      </div>
                      </div>
                    </CardContent>
                    <CardFooter className={cn("bg-white! border-none md:-mt-50", "border border-t-0")}>
                      <Link
                          className="flex items-center gap-3 pt-3 text-left text-sm font-medium"
                          to="/shop/women/handbags/view-all"
                        >
                          <img
                            className="size-20 shrink-0 object-fit"
                            src={item.productImage}
                            alt=""
                          />
                          <span>{item.productName}</span>
                        </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </DialogContent>
        )}
        {isDialogOpen && (
          <DialogPortal>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label="Previous item"
              className="fixed top-1/2 left-2 z-[60] hidden -translate-y-1/2 rounded-full bg-background min-[641px]:inline-flex sm:left-[max(0.5rem,calc(50%_-_28rem))]"
              onClick={() => moveDialogCarousel(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label="Next item"
              className="fixed top-1/2 right-2 z-[60] hidden -translate-y-1/2 rounded-full bg-background min-[641px]:inline-flex sm:right-[max(0.5rem,calc(50%_-_28rem))]"
              onClick={() => moveDialogCarousel(1)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label="Close gallery"
              className="fixed top-145 right-158 z-[60] hidden -translate-y-1/2 rounded-full bg-background min-[641px]:inline-flex"
              onClick={closeDialog}
            >
              <X aria-hidden="true" />
            </Button>
          </DialogPortal>
        )}
      </Dialog>
      
    </section>
  )
}

export default LookGoodToGether;
