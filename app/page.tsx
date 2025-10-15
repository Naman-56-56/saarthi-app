"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { LanguageSelector } from "@/components/sarthi/language-selector"
import { cn } from "@/lib/utils"

export default function OnboardingPage() {
  const [step, setStep] = useState<0 | 1 | 2>(0)
  const [consent, setConsent] = useState(false)
  const [phone, setPhone] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState("")

  return (
    <main className="min-h-dvh flex flex-col bg-background">
      <header className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/sarthi-logo-circle.jpg" alt="Sarthi logo" width={40} height={40} className="rounded-md" />
          <span className="font-semibold text-balance">Sarthi</span>
        </div>
        <LanguageSelector />
      </header>

      <section className="flex-1 px-4 pb-6">
        {step === 0 && (
          <Card className="shadow-md">
            <CardHeader className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border px-2 py-1 text-xs text-muted-foreground">
                <span>New</span>
                <span aria-hidden>•</span>
                <span>Sarthi</span>
              </div>
              <CardTitle className="text-2xl text-pretty leading-snug">
                Empowering the Deserving, Not Just the Documented.
              </CardTitle>
              <CardDescription className="text-sm leading-6">
                Minimal, modern, and human — designed for trust and inclusivity.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-2xl border overflow-hidden">
                <Image
                  src="/images/home-hero.jpg"
                  alt="Inclusive community support, clean geometric composition"
                  width={640}
                  height={360}
                  className="w-full h-auto"
                  priority
                />
              </div>
              <div className="grid gap-3">
                <Button className="w-full" onClick={() => setStep(1)}>
                  Get Started
                </Button>
                <Button variant="secondary" className="w-full" onClick={() => setStep(1)}>
                  Learn More
                </Button>
              </div>
              <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                <span>Secure</span>
                <span aria-hidden>•</span>
                <span>No ads</span>
                <span aria-hidden>•</span>
                <span>Consent-first</span>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 1 && (
          <Card className="border-none shadow-none bg-transparent">
            <CardHeader>
              <CardTitle className="text-xl">Consent & Privacy</CardTitle>
              <CardDescription>
                Your data stays yours. We only use it to verify eligibility with your permission.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="consent"
                  checked={consent}
                  onCheckedChange={(v) => setConsent(!!v)}
                  aria-describedby="consent-desc"
                />
                <div>
                  <Label htmlFor="consent" className="cursor-pointer">
                    I agree to data usage and consent policy.
                  </Label>
                  <p id="consent-desc" className="text-muted-foreground text-sm leading-6">
                    We use secure, encrypted data sharing. You can withdraw consent anytime in Settings.
                  </p>
                </div>
              </div>
              <div className="grid gap-3">
                <Button className="w-full" onClick={() => setStep(2)} disabled={!consent}>
                  Continue
                </Button>
                <Button variant="secondary" className="w-full" onClick={() => setConsent(false)}>
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card className="border-none shadow-none bg-transparent">
            <CardHeader>
              <CardTitle className="text-xl">Sign In / Sign Up</CardTitle>
              <CardDescription>OTP mobile login. Optional: use Aadhaar or DigiLocker.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number</Label>
                <Input
                  id="phone"
                  inputMode="numeric"
                  placeholder="Enter 10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-describedby="phone-help"
                />
                <p id="phone-help" className="text-muted-foreground text-sm leading-6">
                  We’ll send a one-time password (OTP) to verify your number.
                </p>
              </div>

              {!otpSent ? (
                <Button
                  className="w-full"
                  onClick={() => {
                    if (phone.trim().length >= 10) setOtpSent(true)
                  }}
                  aria-disabled={phone.trim().length < 10}
                >
                  Send OTP
                </Button>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="otp">Enter OTP</Label>
                    <Input
                      id="otp"
                      inputMode="numeric"
                      placeholder="123456"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-3">
                    <Link
                      href={otp.trim().length >= 4 ? "/dashboard" : "#"}
                      aria-disabled={otp.trim().length < 4}
                      className={cn(
                        "inline-flex w-full items-center justify-center rounded-md px-4 py-2 text-sm font-medium",
                        otp.trim().length >= 4
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground cursor-not-allowed",
                      )}
                    >
                      Continue to Dashboard
                    </Link>
                    <Button variant="secondary" className="w-full" onClick={() => setOtpSent(false)}>
                      Resend / Change Number
                    </Button>
                  </div>
                </div>
              )}

              <Separator />
              <div className="grid gap-3">
                <Button variant="outline" className="w-full bg-transparent">
                  Sign in with Aadhaar
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Sign in with DigiLocker
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </section>
    </main>
  )
}
