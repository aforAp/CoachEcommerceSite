import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import { Button } from '../ui/button'
import { useEffect } from "react";

type Data = {
  id: number,
  name: string,
  price: string,
  image: string
}
const dummyData = [
  { id: 1, name: "Leather Shoulder Bag", price: "$295.00", image: "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 2, name: "Quilted Chain Bag", price: "$325.00", image: "https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 3, name: "Everyday Tote Bag", price: "$275.00", image: "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 4, name: "Mini Crossbody Bag", price: "$195.00", image: "https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 5, name: "Signature Zip Purse", price: "$150.00", image: "https://images.unsplash.com/photo-1696192505937-08400f91e631?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 6, name: "Leather Coin Purse", price: "$85.00", image: "https://images.unsplash.com/photo-1570431118100-c24a54fdeab0?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 7, name: "Small Foldover Purse", price: "$175.00", image: "https://images.unsplash.com/photo-1696192505937-08400f91e631?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 8, name: "Leather Tag Keychain", price: "$65.00", image: "https://images.unsplash.com/photo-1575908539614-ff89490f4a78?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 9, name: "Heart Charm Keychain", price: "$75.00", image: "https://images.unsplash.com/photo-1762587596660-738308fe432e?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 10, name: "Gold Ring Keychain", price: "$95.00", image: "https://images.unsplash.com/photo-1575908539614-ff89490f4a78?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
];

const ArrayData:Data[] = [];



const MoreThings = () => {

  useEffect(() => {
function shuffleData() {
  for (let i = dummyData.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ArrayData[i], ArrayData[j]] = [dummyData[j], dummyData[i]];
  }
}
shuffleData();
}, [dummyData]);

  return (
    <div className="w-full mt-4">
       <h2
              className="mt-2 text-xl mb-4 text-center font-helvetica-73 tracking-[0.05em]"
              id="gift-services-title"
            >
              More things you might like
            </h2>
      <Carousel className="mx-auto mt-10 w-full max-w-6xl px-12">
        <CarouselContent>
          {ArrayData.map((data) => (
            <CarouselItem className="h-[380px] mx-1 sm:basis-1/4" key={data.id}>
              <Card className="h-full px-0 py-0 m-0 w-[98%] gap-0 rounded-none ring-0 border-none">
                <CardContent className="px-0 py-0">
                  <img
                    alt={data.name}
                    className="mb-4 h-[250px] w-full object-fit p-0 m-0"
                    src={data.image}
                  />
                  <CardTitle className="ml-5 font-helvetica-53 truncate">{data.name}</CardTitle>
                  <p className="text-center mt-1 text-sm font-helvetica-33 text-neutral-700">{data.price}</p>
                </CardContent>
                <CardFooter className="flex align-center justify-center border-none bg-white">
                  <Button className="w-1/2 rounded-2xl bg-white text-black/90 text-[12px] border-black/10 border-[1px]">Add To Bag</Button>
                </CardFooter>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="!left-2 mt-32" />
        <CarouselNext className="!right-2 mt-32 border-none hover:!bg-background hover:!text-foreground" />
      </Carousel>
    </div>
  )
}

export default MoreThings
