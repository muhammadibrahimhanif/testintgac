"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/utils";

export function WhatsappPreviewCard({ text }: { text: string }) {
  async function handleCopy() {
    const ok = await copyToClipboard(text);
    if (ok) {
      toast.success("Berhasil disalin ke clipboard.");
    } else {
      toast.error("Gagal menyalin. Coba tekan lama teksnya untuk salin manual.");
    }
  }

  return (
    <Card className="flex flex-col gap-3">
      <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-muted p-3 font-mono text-[13px] leading-relaxed text-foreground">
        {text}
      </pre>
      <Button onClick={handleCopy} size="lg">
        <Copy size={17} />
        Salin ke WhatsApp
      </Button>
    </Card>
  );
}
