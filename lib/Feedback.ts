interface FeedbackData {
    _id?:string
    "classTitle": string
    "schedule": string
    "positive": string
    "negative": string
    "suggestion": string|undefined
    "fullname": string|undefined
    "createdAt"?:  string
}

export type {
    FeedbackData
}