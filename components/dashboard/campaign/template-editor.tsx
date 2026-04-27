"use client"

import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor"
import { Input } from "@/components/ui/input"
import { useCampaignStore } from "@/store/campaign-store"

export default function TemplateEditor() {
    const { campaign, setSubject } = useCampaignStore()
    return (
        <div className="py-3 space-y-3">
            <div className="px-2">
                <Input placeholder="Subject" value={campaign.subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <SimpleEditor />
        </div>
    )
}