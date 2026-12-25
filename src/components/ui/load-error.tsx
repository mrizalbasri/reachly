import { AlertTriangle, RotateCw } from 'lucide-react'
import { Button } from './button'
import { Card } from './card'

export function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <Card role="alert" className="py-16 text-center flex flex-col items-center justify-center gap-3">
      <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
        <AlertTriangle className="w-6 h-6" />
      </div>
      <h3 className="font-semibold text-sm text-[#1C1C1E]">Gagal Memuat Data</h3>
      <p className="text-xs text-[#8E8E93] max-w-sm">
        Data tidak bisa diambil dari server. Tunggu sebentar, lalu coba lagi.
      </p>
      <Button onClick={onRetry} size="sm">
        <RotateCw className="w-3.5 h-3.5" />
        Coba Lagi
      </Button>
    </Card>
  )
}
