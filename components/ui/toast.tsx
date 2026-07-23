"use client";

import { Toast } from "@base-ui/react/toast";
import { cn } from "@/lib/utils";

export const toastManager = Toast.createToastManager();

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      className={cn(
        "pointer-events-auto w-full border border-grid-line bg-background text-foreground shadow-lg",
        "transition-[opacity,transform] duration-300 ease-out",
        "data-[starting-style]:translate-y-3 data-[starting-style]:opacity-0",
        "data-[ending-style]:translate-y-3 data-[ending-style]:opacity-0",
      )}
    >
      <Toast.Content className="flex items-center gap-3 px-4 py-3">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {toast.title ? <Toast.Title className="text-sm font-medium" /> : null}
          <Toast.Description className="text-sm" />
        </div>
        <Toast.Close
          aria-label="Dismiss"
          className="-mr-1 flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
        >
          <svg viewBox="0 0 16 16" aria-hidden className="size-4">
            <path
              d="M4 4l8 8M12 4l-8 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}

/** Single toast renderer, pinned bottom-right. Drop <Toaster/> once near the app root. */
export function Toaster() {
  return (
    <Toast.Provider toastManager={toastManager} limit={1}>
      <Toast.Portal>
        <Toast.Viewport className="fixed right-4 bottom-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 sm:right-6 sm:bottom-6">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
