"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import useSWR from "swr";
import {fetcher} from "@/lib/fetcher";
import {Spinner} from "@/components/ui/spinner";

interface FeedbackData {
  _id:string
  "classTitle": string
  "schedule": string
  "positive": string
  "negative": string
  "suggestion": string|undefined
  "fullname": string|undefined
  "createdAt":  string
}

interface FeedbackPagination {
  page:number,
  pageSize:number
  feedbacks:FeedbackData[]
}

export default function AdminPage() {
  const {data , isLoading,error} = useSWR<FeedbackPagination>(`/api/v1/feedback`,fetcher)
  

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }
  
  if (isLoading){
    return <Spinner />
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-7xl"
        >
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="mb-2 font-sans text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">
                {data?.feedbacks?.length} feedback submission(s)
              </p>
            </div>
          </div>

          {data?.feedbacks?.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 py-16"
            >
              <svg
                className="mb-4 h-12 w-12 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <p className="text-lg font-medium text-muted-foreground">No feedback submissions yet</p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[140px]">Date</TableHead>
                      <TableHead className="w-[200px]">Class Title</TableHead>
                      <TableHead className="w-[140px]">Schedule</TableHead>
                      <TableHead>What's going well?</TableHead>
                      <TableHead>What's not going well?</TableHead>
                      <TableHead>Suggestions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.feedbacks?.map((feedback, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {formatDate(feedback.createdAt)}
                        </TableCell>
                        <TableCell className="text-sm font-medium">{feedback.classTitle}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{feedback.schedule}</TableCell>
                        <TableCell className="max-w-xs">
                          <p className="line-clamp-3 text-sm leading-relaxed">{feedback.positive}</p>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <p className="line-clamp-3 text-sm leading-relaxed">{feedback.negative}</p>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <p className="line-clamp-3 text-sm leading-relaxed">{feedback.suggestion}</p>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </motion.div>
          )}
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
