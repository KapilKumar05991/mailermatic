"use client"
import Papa from "papaparse"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DataTable } from "@/components/data-table/table";
import { useTableStore } from "@/store/table-store";
import { getColumns } from "@/components/data-table/columns";
import { AddRecepientDialog } from "@/components/data-table/recepient-dialog";
import { useCampaignStore } from "@/store/campaign-store";

type Prop = {
    campaign: any
}

export default function Recepients({campaign}: Prop) {
    const [file, setFile] = useState<File | null>(null);
    const {setFields,setData, data} = useTableStore(state => state)
    const {setCampaign,setSubject} = useCampaignStore(state => state)

    useEffect(() => {
        setCampaign(campaign)
        setSubject(campaign.subject)
    },[campaign])

    function parseFile() {
        if (!file) {
            toast.error("Please Select a file")
            return;
        }

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {

                const emailExist = results.meta.fields?.some((field) => field.toLowerCase().includes("email"))

                if (!emailExist) {
                    toast.error("Email column not found")
                    return;
                }
                
                setFields(results.meta.fields || ['Email'])
                setData(results.data)
            }
        })

    }
    const columns = getColumns()
    return (
        <div className="py-3 space-y-3">
            <div className="px-2 flex flex-wrap gap-3">
                <Label htmlFor="file">Upload File (Type: CSV,Excel)</Label>
                <Input className="w-xs" id="file" type="file" accept=".csv,.xlsx" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                <Button onClick={parseFile}>Parse</Button>
                <AddRecepientDialog />
            </div>
            <div className="p-2">               
                <DataTable columns={columns} data={data} />
            </div>
        </div>
    )
}