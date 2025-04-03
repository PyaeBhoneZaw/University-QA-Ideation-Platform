"use client"

import axios from "axios"
import { useState } from "react"
import { API_BASE_URL } from "../../utils/apiConfig"
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils"

export const useReport = () => {
  const [isReporting, setIsReporting] = useState(false)

  const reportIdea = async (ideaId: number, reason: string): Promise<boolean> => {
    setIsReporting(true)

    try {
      const response = await axios.post(`${API_BASE_URL}/reported-ideas`, { ideaId, reason }, { withCredentials: true })

      if (response?.data?.success) {
        showSuccessMessage("Report submitted successfully")
        return true
      } else {
        showErrorMessage(response?.data?.message || "Failed to submit report")
        return false
      }
    } catch (error: any) {
      console.error("Error reporting idea:", error)
      showErrorMessage(error?.response?.data?.message || "An error occurred while submitting your report")
      return false
    } finally {
      setIsReporting(false)
    }
  }

  return {
    isReporting,
    reportIdea,
  }
}

