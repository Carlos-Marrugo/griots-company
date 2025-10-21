"use client"
import { RadioSchedule } from "./radio-schedule"
import { AdminOnly } from "@/components/auth/admin-only"
import { AddRadioScheduleDialog } from "@/components/admin/add-radio-schedule-dialog"

export function RadioScheduleSection() {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <AdminOnly>
          <AddRadioScheduleDialog />
        </AdminOnly>
      </div>
      <RadioSchedule />
    </div>
  )
}
