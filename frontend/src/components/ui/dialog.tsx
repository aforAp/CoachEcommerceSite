import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

function Dialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogPortal(props: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "pointer-events-none fixed inset-0 z-50 bg-black/30 supports-backdrop-filter:backdrop-blur-xs data-ending-style:opacity-0 data-starting-style:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  scrollable = false,
  ...props
}: DialogPrimitive.Popup.Props & { scrollable?: boolean }) {
  const popup = (
    <DialogPrimitive.Popup
      data-slot="dialog-content"
      className={cn(
        scrollable
          ? "relative z-50 my-auto mx-auto grid w-[calc(100%-2rem)] gap-4 rounded-2xl bg-background p-6 text-foreground shadow-lg outline-none data-ending-style:opacity-0 data-starting-style:opacity-0"
          : "fixed top-1/2 left-1/2 z-50 -mt-4 grid h-[90vh] max-h-[95vh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-2xl bg-background p-6 text-foreground shadow-lg outline-none data-ending-style:opacity-0 data-starting-style:opacity-0",
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close
        aria-label="Close dialog"
        className="absolute top-3 right-3 rounded-sm p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
      </DialogPrimitive.Close>
    </DialogPrimitive.Popup>
  )

  return (
    <DialogPortal>
      {scrollable ? (
        <div className="fixed inset-0 z-50 flex min-h-dvh flex-col items-center overflow-y-auto">
          <DialogOverlay />
          {popup}
        </div>
      ) : (
        <>
          <DialogOverlay />
          {popup}
        </>
      )}
    </DialogPortal>
  )
}

function DialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5 text-center sm:text-left", className)}
      {...props}
    />
  )
}

function DialogTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg font-semibold leading-none", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
}
