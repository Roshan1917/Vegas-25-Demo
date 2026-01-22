import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center justify-center min-h-screen px-8">
        <div className="max-w-6xl w-full">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="flex justify-center mb-6">
                <Image src="/trigent-logo.svg" alt="Trigent" width={200} height={60} className="h-12 w-auto" />
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Freight Customer Service Automation Agent
              </h1>

              <div className="space-y-3">
                <p className="text-lg text-muted-foreground">Answer freight questions fast — chat, email, or voice.</p>
                <p className="text-lg text-muted-foreground">Improve TAT by 60–80%. Lower support cost by up to 40%.</p>
                <p className="text-lg text-muted-foreground">
                  Only complex issues escalate — your team focuses on value.
                </p>
              </div>
            </div>

            {/* Value chips */}
            <div className="flex flex-wrap justify-center gap-2">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                Seamless with TMS & CRM
              </div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                Auto-attach POD/BOL/Invoice
              </div>
            </div>

            {/* Primary CTA */}
            <div className="pt-4">
              <Link href="/inbox">
                <Button size="lg" className="text-base px-8 py-3">
                  Open Inbox
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
