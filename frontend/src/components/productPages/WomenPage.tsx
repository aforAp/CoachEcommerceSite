import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../ui/button';
import WomenPageLoader from './WomenPageLoader'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from 'react';

const Datas = [
    {
        title: "Category"
    },
    {
        title: "bag Categories"
    },
    {
        title: "color"
    },
    {
        title: "bag size"
    },
    {
        title: "price"
    },
    {
        title: "size"
    },
    {
        title: "collection"
    }
];

const WomenPage = () => {
    const isLoading = false;
    const [activePopover, setActivePopover] = useState<number | null>(null);
  return (
    <div>
      {isLoading && <WomenPageLoader />}
      <div className='flex items-center gap-5'>
 <h1 className="font-helvetica-63 text-3xl">Styles for Women</h1>
      <p className="font-helvetica-19 mt-2 tracking-widest uppercase">882 items</p>
      </div>
      <div className='mt-10' />
      <div className='flex gap-2 font-helvetica-43'>
      {Datas.map((data, index) => (
          <Popover key={index}  open={activePopover === index}
    onOpenChange={(open) => {
      setActivePopover(open ? index : null);
    }}>
        <PopoverTrigger render={<Button variant="outline" className="w-fit gap-2 rounded-3xl py-5">{data.title}
          {activePopover === index ? (
            <ChevronUp />
          ) : (
            <ChevronDown />
          )} </Button>} />
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>{data.title}</PopoverTitle>
            <PopoverDescription>
              Set the dimensions for the layer.
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      ))}
          </div>
    </div>
  )
}

export default WomenPage
