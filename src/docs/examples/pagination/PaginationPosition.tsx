import { Pagination } from '../../../components/ui/Pagination'

export const PaginationPosition = () => (
  <div className="w-full space-y-6">
    <div className="border-2 border-(--lithos-border) p-4">
      <p className="mb-3 text-xs font-mono font-bold uppercase tracking-widest">left</p>
      <Pagination count={3} defaultValue={2} position="left" size="sm" aria-label="Left aligned pages" />
    </div>

    <div className="border-2 border-(--lithos-border) p-4">
      <p className="mb-3 text-xs font-mono font-bold uppercase tracking-widest">center</p>
      <Pagination count={3} defaultValue={2} position="center" size="sm" aria-label="Center aligned pages" />
    </div>

    <div className="border-2 border-(--lithos-border) p-4">
      <p className="mb-3 text-xs font-mono font-bold uppercase tracking-widest">right</p>
      <Pagination count={3} defaultValue={2} position="right" size="sm" aria-label="Right aligned pages" />
    </div>
  </div>
)
