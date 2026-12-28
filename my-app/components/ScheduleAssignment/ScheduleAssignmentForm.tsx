'use client'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
} from '@/components/ui/card'

import TeamMultiSelect from './TeamMultiSelect'

import type {
  Team,
  ScheduleAssignmentData,
} from './types/schedule'

type Props = {
  initialName: string
  initialTeamIds: string[]
  teams: Team[]
  onSave: (data: ScheduleAssignmentData) => void
  onCancel?: () => void
}

const ScheduleAssignmentForm = ({
  initialName,
  initialTeamIds,
  teams,
  onSave,
  onCancel,
}: Props) => {
  const [name, setName] = useState(initialName)
  const [teamIds, setTeamIds] = useState(initialTeamIds)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    onSave({
      name,
      teamIds,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="space-y-3">
        <h3 className="font-semibold">General</h3>

        <Card>
          <CardContent className="space-y-5 p-4">
            <div className="space-y-2">
              <Label>Name</Label>

              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Schedule name"
              />
            </div>

            <div className="space-y-3">
              <div>
                <Label>Teams</Label>

                <p className="text-sm text-muted-foreground">
                  Manage teams assigned to this schedule
                </p>
              </div>

              <TeamMultiSelect
                teams={teams}
                selectedIds={teamIds}
                onChange={setTeamIds}
              />
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
        )}

        <Button type="submit">
          Save
        </Button>
      </div>
    </form>
  )
}

export default ScheduleAssignmentForm