import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { penjemputanTerbaru } from "@/lib/dummy-data";
import { cn } from "@/lib/utils";

const statusStyle: Record<string, string> = {
  Selesai: "bg-organik/10 text-organik border-organik/20",
  Dijemput: "bg-daurulang/10 text-daurulang border-daurulang/20",
  Menunggu: "bg-anorganik/10 text-anorganik border-anorganik/20",
};

export function RecentPickups() {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold">Penjemputan Terbaru</h3>
          <p className="text-sm text-ink/50">5 aktivitas terakhir hari ini</p>
        </div>
        <button className="text-sm font-medium text-brand hover:underline">Lihat semua</button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-ink/10">
            <TableHead className="text-ink/50">Warga</TableHead>
            <TableHead className="text-ink/50">Jenis</TableHead>
            <TableHead className="text-ink/50 text-right">Berat</TableHead>
            <TableHead className="text-ink/50">Status</TableHead>
            <TableHead className="text-ink/50 text-right">Waktu</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {penjemputanTerbaru.map((row) => (
            <TableRow key={row.id} className="border-ink/5">
              <TableCell className="font-medium">{row.warga}</TableCell>
              <TableCell className="text-ink/70">{row.jenis}</TableCell>
              <TableCell className="text-right font-mono text-sm">{row.berat} kg</TableCell>
              <TableCell>
                <Badge variant="outline" className={cn("font-normal", statusStyle[row.status])}>
                  {row.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-mono text-xs text-ink/50">{row.waktu}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}