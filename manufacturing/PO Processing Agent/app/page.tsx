"use client"

import { useState } from "react"
import LandingPage from "@/components/landing-page"
import MainApplication from "@/components/main-application"

export default function TrigentPOAgent() {
  const [isStarted, setIsStarted] = useState(false)

  if (!isStarted) {
    return <LandingPage onStart={() => setIsStarted(true)} />
  }

  return <MainApplication />
}
