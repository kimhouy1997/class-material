"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {schedules, subject_classes} from "@/lib/constants";
import {Divide} from "lucide-react";
import {Separator} from "@/components/ui/separator";
import {InputOTP} from "@/components/ui/input-otp";
import {Input} from "@/components/ui/input";
import {Alert, AlertTitle} from "@/components/ui/alert";
import {FeedbackData} from "@/lib/Feedback";
import {fetcher} from "@/lib/fetcher";



export default function FeedbackPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<FeedbackData>({
    classTitle: "",
    schedule: "",
    positive: "",
    negative: "",
    suggestion: "",
    fullname:""
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try{
      await fetcher<FeedbackData>('/api/v1/feedback', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
     
    }catch (e) {
      console.error(e)
    }finally {
      setIsSubmitting(false)
      setIsSubmitted(true)
      // Redirect to home after 3 seconds
      setTimeout(() => {
        router.push("/")
      }, 3000)
    }
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />

        <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10"
            >
              <svg className="h-10 w-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>

            <h2 className="mb-3 font-sans text-2xl font-bold text-foreground">
              Thank you for sharing your feedback anonymously!
            </h2>
            <p className="text-muted-foreground">Your input helps us improve. Redirecting you back...</p>
          </motion.div>
        </main>

        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl"
        >
          <div className="mb-8">
            <h1 className="mb-2 font-sans text-3xl font-bold text-foreground">Share Your Feedback</h1>
            <p className="text-muted-foreground">
              Your responses are completely anonymous. Be honest and constructive.
            </p>
            <AlertTitle className="mt-3"> Please fill in all required fields marked with <span className="text-red-400">*</span>.</AlertTitle>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="space-y-2"
            >
              <Label htmlFor="classTitle" className="text-base font-medium">
                Class Title <span className="text-red-400">*</span>
              </Label>
              <select
                id="classTitle"
                value={formData.classTitle}
                onChange={(e) => setFormData({ ...formData, classTitle: e.target.value })}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select a class...</option>
                
                {
                  subject_classes.map((c,index)=>{
                    return (
                        <option key={c.id} value={c.name}>{c.name}</option>
                    )
                  })
                }
              </select>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="space-y-2"
            >
              <Label htmlFor="classSchedule" className="text-base font-medium">
                Class Schedule  <span className="text-red-400">*</span>
              </Label>
              <select
                id="classSchedule"
                value={formData.schedule}
                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select a schedule...</option>
               
                {
                  schedules.map((s,index)=>{
                    return (
                        <option key={s} value={s}>{s}</option>
                    )
                  })
                }
              </select>
            </motion.div>

            

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="space-y-2"
            >
              <Label htmlFor="notGoingWell" className="text-base font-medium">
                What's not going well?  <span className="text-red-400">*</span>
              </Label>
              <Textarea
                id="notGoingWell"
                placeholder="Share any challenges or concerns..."
                value={formData.negative}
                onChange={(e) => setFormData({ ...formData, negative: e.target.value })}
                required
                rows={4}
                className="resize-none"
              />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="space-y-2"
            >
              <Label htmlFor="goingWell" className="text-base font-medium">
                What's going well?
              </Label>
              <Textarea
                  id="goingWell"
                  placeholder="Share what you appreciate about the class..."
                  value={formData.positive}
                  onChange={(e) => setFormData({ ...formData, positive: e.target.value })}

                  rows={4}
                  className="resize-none"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="space-y-2"
            >
              <Label htmlFor="suggestions" className="text-base font-medium">
                Any suggestions?
              </Label>
              <Textarea
                id="suggestions"
                placeholder="Share ideas for improvement..."
                value={formData.suggestion}
                onChange={(e) => setFormData({ ...formData, suggestion: e.target.value })}
                rows={4}
                className="resize-none"
              />
            </motion.div
            >
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="space-y-2"
            >
             <Separator/>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="space-y-2"
            >
              <Label htmlFor="feedback-name" className="text-base font-medium">
                Your full name
              </Label>
              <p>You can provide your name if you’d like us to address your issue personally.</p>
              <Input onChange={(e) => setFormData({ ...formData, fullname: e.target.value })} placeholder={'Enter your full name'}/>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="flex gap-3 pt-4"
            >
              <Button type="button" variant="outline" onClick={() => router.push("/")} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} className="flex-1">
                {isSubmitting ? (
                  <>
                    <svg className="mr-2 h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  "Submit Feedback"
                )}
              </Button>
            </motion.div>
          </form>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
