"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight, Home, Menu, Maximize, Minimize } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useEffect, useRef, useState } from "react"

interface PresentationLayoutProps {
  slides: React.ReactNode[]
  currentSlide: number
  setCurrentSlide: (slide: number) => void
  totalSlides: number
  mainSlideCount: number
  slideTitles: string[]
}

export default function PresentationLayout({
  slides,
  currentSlide,
  setCurrentSlide,
  totalSlides,
  mainSlideCount,
  slideTitles,
}: PresentationLayoutProps) {
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const slideContainerRef = useRef<HTMLElement>(null)
  const isBackupSlide = currentSlide >= mainSlideCount
  const backupIndex = currentSlide - mainSlideCount + 1
  const backupCount = totalSlides - mainSlideCount
  const progressValue = Math.min(((currentSlide + 1) / mainSlideCount) * 100, 100)

  const goToNextSlide = () => {
    setCurrentSlide(Math.min(currentSlide + 1, totalSlides - 1))
  }

  const goToPrevSlide = () => {
    setCurrentSlide(Math.max(currentSlide - 1, 0))
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const isTypingTarget = (target: EventTarget | null) => {
    const el = target as HTMLElement | null
    if (!el) return false

    const tag = el.tagName?.toLowerCase()
    return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable
  }

  // Full-screen toggle function
  const toggleFullScreen = async () => {
    if (!document.fullscreenElement) {
      try {
        await document.documentElement.requestFullscreen()
        setIsFullScreen(true)
      } catch (err) {
        console.error(`Error attempting to enable full-screen mode: ${(err as Error).message} (${(err as Error).name})`)
      }
    } else {
      if (document.exitFullscreen) {
        try {
          await document.exitFullscreen()
          setIsFullScreen(false)
        } catch (err) {
          console.error(`Error attempting to exit full-screen mode: ${(err as Error).message} (${(err as Error).name})`)
        }
      }
    }
  }

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (isMounted) {
      slideContainerRef.current?.focus({ preventScroll: true })
    }
  }, [isMounted, currentSlide])

  useEffect(() => {
    const nextKeys = ["PageDown", "ArrowRight", " ", "Spacebar", "Enter"]
    const prevKeys = ["PageUp", "ArrowLeft", "Backspace"]
    const noScrollKeys = ["PageDown", "PageUp", " ", "Spacebar", "ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft", "Backspace", "Home", "End"]

    const handleKeyDown = async (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return

      // Debug PP1000 presenter mappings while testing:
      // console.log("Presenter key:", event.key)

      if (noScrollKeys.includes(event.key)) {
        event.preventDefault()
      }

      if (nextKeys.includes(event.key)) {
        setCurrentSlide(Math.min(currentSlide + 1, totalSlides - 1))
        return
      }

      if (prevKeys.includes(event.key)) {
        setCurrentSlide(Math.max(currentSlide - 1, 0))
        return
      }

      if (event.key === "Home") {
        setCurrentSlide(0)
        return
      }

      if (event.key === "End") {
        setCurrentSlide(totalSlides - 1)
        return
      }

      if (event.key === "Escape" && document.fullscreenElement && document.exitFullscreen) {
        event.preventDefault()
        try {
          await document.exitFullscreen()
        } catch (err) {
          console.error(`Error attempting to exit full-screen mode: ${(err as Error).message} (${(err as Error).name})`)
        }
      }
    }

    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement)
    }

    window.addEventListener("keydown", handleKeyDown)
    document.addEventListener("fullscreenchange", handleFullScreenChange)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("fullscreenchange", handleFullScreenChange)
    }
  }, [currentSlide, setCurrentSlide, totalSlides])

  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-[#f8fafc] via-white to-cyan-50 text-slate-900">
      <header className="sticky top-0 z-50 w-full flex-shrink-0 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-1 md:gap-2">
            {isMounted && (
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Open navigation</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                  <nav className="flex flex-col gap-4 p-4">
                    <h3 className="font-semibold text-lg">Slides</h3>
                    {slideTitles.map((title, index) => (
                      <Button
                        key={index}
                        variant={currentSlide === index ? "secondary" : "ghost"}
                        onClick={() => {
                          goToSlide(index)
                          // Consider closing the sheet after navigation on mobile
                          // This requires passing the sheet's open/setOpen state down or using a ref
                        }}
                className="justify-start text-left"
                      >
                        {index + 1}. {title}
                      </Button>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            )}
            {isMounted && (
              <Button variant="ghost" size="icon" onClick={() => goToSlide(0)} title="Go to Hero Slide">
                <Home className="h-5 w-5" />
              </Button>
            )}
            {isMounted && (
              <span className="text-md font-bold text-muted-foreground hidden md:block">
                {isBackupSlide ? `Backup Q&A ${backupIndex}/${backupCount}` : `Diapo ${currentSlide + 1} sur ${mainSlideCount}`}
              </span>
            )}
          </div>

          <div className="flex-1 max-w-md mx-2 md:mx-4 hidden md:block">
            {isMounted && <Progress value={progressValue} className="w-full h-2" />}
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            {isMounted && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={goToPrevSlide}
                  disabled={currentSlide === 0}
                  title="Previous Slide (Left Arrow)"
                >
                  <ChevronLeft className="h-5 w-5" />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={goToNextSlide}
                  disabled={currentSlide === totalSlides - 1}
                  title="Next Slide (Right Arrow)"
                >
                  <ChevronRight className="h-5 w-5" />
                  <span className="sr-only">Next slide</span>
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleFullScreen}
                  title={isFullScreen ? "Exit Full Screen" : "Enter Full Screen"}
                >
                  {isFullScreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                  <span className="sr-only">{isFullScreen ? "Exit full screen" : "Enter full screen"}</span>
                </Button>
              </>
            )}
          </div>
        </div>
        <div className="border-t border-slate-200 p-2 md:hidden">
          <div className="flex items-center justify-between">
            {isMounted && (
              <>
                <span className="text-xs font-medium text-muted-foreground">
                  {isBackupSlide ? `Backup Q&A ${backupIndex}/${backupCount}` : `Slide ${currentSlide + 1}/${mainSlideCount}`}
                </span>
                <Progress value={progressValue} className="w-1/2 h-1.5" />
              </>
            )}
          </div>
        </div>
      </header>

      <main
        ref={slideContainerRef}
        tabIndex={0}
        className="min-h-0 flex-1 outline-none"
      >
        {isMounted ? slides[currentSlide] : <div className="flex h-full items-center justify-center p-8">Loading...</div>}
      </main>

    
    </div>
  )
}
