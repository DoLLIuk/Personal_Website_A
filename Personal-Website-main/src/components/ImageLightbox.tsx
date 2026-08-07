import {
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent,
  TouchEvent as ReactTouchEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type LensPosition = {
  x: number;
  y: number;
  sourceX: number;
  sourceY: number;
  imageWidth: number;
  imageHeight: number;
};

type ImageLightboxProps = {
  isOpen: boolean;
  src: string;
  alt: string;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalImages?: number;
};

const magnification = 1.7;

const getLensSize = () =>
  Math.min(504, Math.max(336, Math.round(window.innerWidth * 0.42)));

const getFocusableElements = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => !element.hasAttribute("hidden"));

const ImageLightbox = ({
  isOpen,
  src,
  alt,
  onClose,
  onPrevious,
  onNext,
  currentIndex,
  totalImages = 1,
}: ImageLightboxProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const ignoreNextImageClickRef = useRef(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [isMagnified, setIsMagnified] = useState(false);
  const [lensPosition, setLensPosition] = useState<LensPosition | null>(null);
  const [lensSize, setLensSize] = useState(336);
  const hasGalleryNavigation = totalImages > 1 && Boolean(onPrevious && onNext);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerCapability = () => setHasFinePointer(pointerQuery.matches);

    updatePointerCapability();
    pointerQuery.addEventListener("change", updatePointerCapability);
    return () => pointerQuery.removeEventListener("change", updatePointerCapability);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const updateLensSize = () => setLensSize(getLensSize());
    updateLensSize();
    window.addEventListener("resize", updateLensSize);
    return () => window.removeEventListener("resize", updateLensSize);
  }, [isOpen]);

  useEffect(() => {
    setIsMagnified(false);
    setLensPosition(null);
  }, [src, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previouslyFocusedElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      previouslyFocusedElementRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (hasGalleryNavigation && event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious?.();
        return;
      }

      if (hasGalleryNavigation && event.key === "ArrowRight") {
        event.preventDefault();
        onNext?.();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusableElements = getFocusableElements(dialogRef.current);
      if (focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasGalleryNavigation, isOpen, onClose, onNext, onPrevious]);

  if (!isOpen) {
    return null;
  }

  const updateLensPosition = (clientX: number, clientY: number) => {
    const frame = imageFrameRef.current;
    if (!frame) {
      return;
    }

    const frameRect = frame.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - frameRect.left, 0), frameRect.width);
    const y = Math.min(Math.max(clientY - frameRect.top, 0), frameRect.height);
    const lensRadiusAtSourceScale = lensSize / (2 * magnification);

    setLensPosition({
      x,
      y,
      sourceX: Math.min(
        Math.max(x, lensRadiusAtSourceScale),
        frameRect.width - lensRadiusAtSourceScale,
      ),
      sourceY: Math.min(
        Math.max(y, lensRadiusAtSourceScale),
        frameRect.height - lensRadiusAtSourceScale,
      ),
      imageWidth: frameRect.width,
      imageHeight: frameRect.height,
    });
  };

  const handleImageClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (ignoreNextImageClickRef.current) {
      ignoreNextImageClickRef.current = false;
      return;
    }

    if (!hasFinePointer || event.detail === 0) {
      return;
    }

    if (isMagnified) {
      setIsMagnified(false);
      setLensPosition(null);
      return;
    }

    updateLensPosition(event.clientX, event.clientY);
    setIsMagnified(true);
  };

  const handleImageTouchStart = (event: ReactTouchEvent<HTMLButtonElement>) => {
    const touch = event.touches[0];
    swipeStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleImageTouchEnd = (event: ReactTouchEvent<HTMLButtonElement>) => {
    const start = swipeStartRef.current;
    const touch = event.changedTouches[0];
    swipeStartRef.current = null;

    if (!start || !touch || !hasGalleryNavigation) {
      return;
    }

    const horizontalDistance = touch.clientX - start.x;
    const verticalDistance = touch.clientY - start.y;
    if (
      Math.abs(horizontalDistance) < 48 ||
      Math.abs(horizontalDistance) <= Math.abs(verticalDistance)
    ) {
      return;
    }

    ignoreNextImageClickRef.current = true;
    window.setTimeout(() => {
      ignoreNextImageClickRef.current = false;
    }, 250);

    if (horizontalDistance > 0) {
      onPrevious?.();
    } else {
      onNext?.();
    }
  };

  const handleImageKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (!hasFinePointer || (event.key !== "Enter" && event.key !== " ")) {
      return;
    }

    event.preventDefault();
    if (isMagnified) {
      setIsMagnified(false);
      setLensPosition(null);
      return;
    }

    const frameRect = imageFrameRef.current?.getBoundingClientRect();
    if (!frameRect) {
      return;
    }

    updateLensPosition(
      frameRect.left + frameRect.width / 2,
      frameRect.top + frameRect.height / 2,
    );
    setIsMagnified(true);
  };

  return createPortal(
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 rounded-full bg-background/95 p-2 text-foreground shadow-lg transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        aria-label="Close full screen image"
      >
        <X className="h-5 w-5" />
      </button>

      {hasGalleryNavigation && (
        <>
          <button
            type="button"
            onClick={onPrevious}
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-background/95 p-3 text-foreground shadow-lg transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:left-6"
            aria-label="Show previous screenshot"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={onNext}
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-background/95 p-3 text-foreground shadow-lg transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:right-6"
            aria-label="Show next screenshot"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <button
        ref={imageFrameRef}
        type="button"
        onClick={handleImageClick}
        onMouseMove={(event) => {
          if (hasFinePointer && isMagnified) {
            updateLensPosition(event.clientX, event.clientY);
          }
        }}
        onTouchStart={handleImageTouchStart}
        onTouchEnd={handleImageTouchEnd}
        onKeyDown={handleImageKeyDown}
        className={`relative inline-block max-h-[90vh] max-w-[90vw] rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-black ${
          hasFinePointer ? (isMagnified ? "cursor-none" : "cursor-zoom-in") : ""
        }`}
        aria-label={
          hasFinePointer
              ? isMagnified
              ? "Disable 1.7x magnification"
              : "Enable 1.7x magnification"
            : alt
        }
        aria-pressed={hasFinePointer ? isMagnified : undefined}
      >
        <img
          src={src}
          alt={alt}
          className="block max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
        />
        {hasFinePointer && !isMagnified && (
          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white shadow-lg">
            Click image to zoom 1.7×
          </span>
        )}
        {hasFinePointer && isMagnified && lensPosition && (
          <span
            className="pointer-events-none absolute z-10 rounded-full border-2 border-white shadow-2xl"
            style={{
              left: lensPosition.x,
              top: lensPosition.y,
              width: lensSize,
              height: lensSize,
              transform: "translate(-50%, -50%)",
              backgroundImage: `url(${src})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${lensPosition.imageWidth * magnification}px ${lensPosition.imageHeight * magnification}px`,
              backgroundPosition: `${lensSize / 2 - lensPosition.sourceX * magnification}px ${lensSize / 2 - lensPosition.sourceY * magnification}px`,
            }}
          />
        )}
      </button>

      {hasGalleryNavigation && typeof currentIndex === "number" && (
        <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
          {currentIndex + 1} / {totalImages}
        </p>
      )}
    </div>,
    document.body,
  );
};

export default ImageLightbox;
